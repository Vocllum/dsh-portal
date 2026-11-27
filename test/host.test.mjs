import assert from 'node:assert/strict'
import { readFile, readdir, stat } from 'node:fs/promises'
import { join } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { apply } from '../lib/index.js'

const root = fileURLToPath(new URL('..', import.meta.url))
const manifest = JSON.parse(await readFile(join(root, 'package.json'), 'utf8'))

const shippedFiles = async () => {
  const files = [join(root, 'package.json')]
  const walk = async directory => {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      const path = join(directory, entry.name)
      if (entry.isDirectory()) await walk(path)
      else files.push(path)
    }
  }
  for (const name of manifest.files) {
    const path = join(root, name)
    if ((await stat(path)).isDirectory()) await walk(path)
    else files.push(path)
  }
  return files
}

test('host half is inert and needs no services', () => {
  assert.doesNotThrow(() => apply({}))
})

test('client factory materializes with its declared dependencies', async () => {
  let registration
  const previous = globalThis.window
  globalThis.window = {
    __ModuleLoader__: { load: value => { registration = value } },
  }
  try {
    const source = await readFile(new URL('../lib/client.js', import.meta.url), 'utf8')
    new Function(source)()
    assert.equal(registration.id, '@vocllum/dsh-portal')
    const client = registration.factory(specifier => {
      assert.ok(specifier === 'react' || specifier === 'react-dom', specifier)
      return specifier === 'react-dom'
        ? { createPortal: () => null }
        : { createElement: () => null, Fragment: Symbol('Fragment') }
    })
    assert.equal(typeof client.apply, 'function')
    assert.deepEqual(client.inject, ['slots'])
  } finally {
    if (previous === undefined) delete globalThis.window
    else globalThis.window = previous
  }
})

test('client stays inert outside the Desktop protocol', async () => {
  const previous = globalThis.window
  let registration
  globalThis.window = {
    location: { protocol: 'https:' },
    __ModuleLoader__: { load: value => { registration = value } },
  }
  try {
    new Function(await readFile(new URL('../lib/client.js', import.meta.url), 'utf8'))()
    const client = registration.factory(() => ({ createElement: () => null, Fragment: Symbol('Fragment') }))
    const slots = { inject: () => assert.fail('mounted outside dsh-app:') }
    assert.doesNotThrow(() => client.apply({ slots }))
  } finally {
    if (previous === undefined) delete globalThis.window
    else globalThis.window = previous
  }
})

test('manifest is ready to publish', async () => {
  assert.match(manifest.name, /^@?[a-z0-9][a-z0-9-]*(\/[a-z0-9][a-z0-9-]*)?$/)
  assert.match(manifest.version, /^\d+\.\d+\.\d+$/)
  assert.notEqual(manifest.private, true)
  assert.equal(manifest.publishConfig.access, 'public')
  assert.equal(manifest.dsh.bundle.patch, './cordis.patch.yml')
  assert.match(await readFile(join(root, 'cordis.patch.yml'), 'utf8'), new RegExp(`name: ['"]${manifest.name}['"]`))
  for (const name of [...manifest.files, manifest.icon]) await stat(join(root, name))
  for (const language of ['en', 'zh']) {
    const { meta } = JSON.parse(await readFile(join(root, 'locale', `${language}.json`), 'utf8'))
    assert.ok(meta.title.trim() !== '' && meta.description.trim() !== '', `${language} display text`)
  }
})

test('shipped files carry no Tailscale addresses', async () => {
  const personal = /\.ts\.net|\b100\.(?:6[4-9]|[7-9]\d|1[01]\d|12[0-7])\.\d{1,3}\.\d{1,3}\b/i
  for (const file of await shippedFiles()) {
    assert.doesNotMatch(await readFile(file, 'utf8'), personal, file)
  }
})
