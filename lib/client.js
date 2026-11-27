window.__ModuleLoader__.load({
  id: '@vocllum/dsh-portal',
  factory: require => {
    const module = { exports: {} }
    const exports = module.exports
    const React = require('react')
    const ReactDOM = require('react-dom')
    const h = React.createElement

    const PACKAGE_ID = '@vocllum/dsh-portal'
    const STYLE_TAG = `${PACKAGE_ID}/styles.css`
    const REMOTE_FLAG = 'data-dsw-remote'
    const SETTINGS_KEY = `${PACKAGE_ID}/settings`
    // LEGACY-MIGRATION (begin): remove this block, its use in readSettings, and RELEASE-CLEANUP step 1 before publishing.
    // This plugin was developed as @vocllum/dsh-workspace-switcher. Until the new key has been written once,
    // the remote list saved under the old key is read instead. The old key is never modified or deleted.
    const LEGACY_SETTINGS_KEY = '@vocllum/dsh-workspace-switcher/settings'
    const readStoredSettings = () => {
      const current = window.localStorage.getItem(SETTINGS_KEY)
      return current !== null ? current : window.localStorage.getItem(LEGACY_SETTINGS_KEY)
    }
    // LEGACY-MIGRATION (end)
    const TARGET_KEY = `${PACKAGE_ID}/target`
    const LOCAL_ID = 'local'
    const MAX_LABEL_LENGTH = 40
    const PROBE_TIMEOUT_MS = 8_000
    const LOAD_TIMEOUT_MS = 20_000
    const CONTROLS_WIDTH = 138
    const SLOT_GAP = 8
    const FULL_WIDTH = 176
    const COMPACT_WIDTH = 64
    const MENU_WIDTH = 300
    const FULL_NEED = FULL_WIDTH + SLOT_GAP * 2
    const COMPACT_NEED = COMPACT_WIDTH + SLOT_GAP * 2
    const DEFAULT_OFFSET = CONTROLS_WIDTH + SLOT_GAP
    const SCAN_Y = 20
    const SCAN_STEP = 6
    const SCAN_SPAN = 1200
    const MEASURE_INTERVAL_MS = 400
    const CONTROL_SELECTOR = 'button,a[href],input,select,textarea,summary,[role="button"],[role="tab"],[role="menuitem"],[role="switch"],[role="checkbox"],[role="combobox"],[tabindex]:not([tabindex="-1"])'
    const CONTENT_SELECTOR = 'svg,img,canvas,video,iframe'

    const css = `
.dsw-ws-root{position:fixed;top:0;right:146px;height:var(--dsh-windows-titlebar-height,40px);display:flex;align-items:center;z-index:2147482001;color:var(--dsw-alias-label-primary,#fdfdfd);font-family:var(--dsw-font-family,system-ui,sans-serif);font-size:13px;line-height:1;pointer-events:auto;-webkit-app-region:no-drag;user-select:none;transition:right .18s ease}
.dsw-ws-trigger{display:inline-flex;align-items:center;gap:7px;height:28px;padding:0 8px 0 10px;border:0;border-radius:8px;background:transparent;color:var(--dsw-alias-label-secondary,#beb6b8);font:inherit;font-weight:500;cursor:pointer;-webkit-app-region:no-drag;transition:background-color .12s,color .12s}
.dsw-ws-trigger:hover,.dsw-ws-trigger[aria-expanded="true"]{background:var(--dsw-alias-interactive-bg-hover,rgba(255,255,255,.08));color:var(--dsw-alias-label-primary,#fdfdfd)}
.dsw-ws-trigger:active{background:var(--dsw-alias-interactive-bg-active,rgba(255,255,255,.12))}
.dsw-ws-trigger:focus-visible,.dsw-ws-item:focus-visible,.dsw-ws-act:focus-visible,.dsw-ws-btn:focus-visible,.dsw-ws-refresh:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#d97757);outline-offset:1px}
.dsw-ws-refresh{display:grid;flex:none;place-items:center;width:28px;height:28px;margin-right:2px;padding:0;border:0;border-radius:8px;background:transparent;color:var(--dsw-alias-label-secondary,#beb6b8);cursor:pointer;-webkit-app-region:no-drag;transition:background-color .12s,color .12s}
.dsw-ws-refresh:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(255,255,255,.08));color:var(--dsw-alias-label-primary,#fdfdfd)}
.dsw-ws-refresh:active{background:var(--dsw-alias-interactive-bg-active,rgba(255,255,255,.12))}
.dsw-ws-refresh[data-busy] svg{animation:dsw-ws-spin .8s linear infinite}
.dsw-ws-label{max-width:100px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dsw-ws-root[data-compact] .dsw-ws-label{display:none}
.dsw-ws-chevron{opacity:.65;transition:transform .15s}
.dsw-ws-trigger[aria-expanded="true"] .dsw-ws-chevron{transform:rotate(180deg)}
.dsw-ws-dot{flex:none;width:6px;height:6px;border-radius:50%}
.dsw-ws-dot--warn{background:var(--dsw-alias-state-warn-primary,#f59e0b);animation:dsw-ws-pulse 1.2s ease-in-out infinite}
.dsw-ws-dot--error{background:var(--dsw-alias-state-error-primary,#ef4444)}
.dsw-ws-backdrop{position:fixed;inset:0;z-index:2147482000;pointer-events:auto;-webkit-app-region:no-drag}
.dsw-ws-menu{position:absolute;top:36px;right:0;width:${MENU_WIDTH}px;max-height:calc(100vh - 56px);overflow-y:auto;padding:6px;border:1px solid var(--dsw-alias-border-l2,rgba(255,255,255,.18));border-radius:12px;background:var(--dsw-alias-bg-layer-2,#282828);color:var(--dsw-alias-label-primary,#fdfdfd);box-shadow:0 18px 44px rgba(0,0,0,.45),0 2px 8px rgba(0,0,0,.25);transform-origin:top right;animation:dsw-ws-pop .12s ease-out;-webkit-app-region:no-drag}
.dsw-ws-menu[data-start]{left:0;right:auto;transform-origin:top left}
.dsw-ws-row{display:flex;align-items:center;gap:2px;border-radius:8px}
.dsw-ws-row:hover,.dsw-ws-row:has(:focus-visible){background:var(--dsw-alias-interactive-bg-hover,rgba(255,255,255,.08))}
.dsw-ws-item{display:flex;flex:1;align-items:center;gap:10px;min-width:0;padding:8px;border:0;border-radius:8px;background:transparent;color:var(--dsw-alias-label-primary,#fdfdfd);font:inherit;text-align:left;cursor:pointer}
.dsw-ws-glyph{display:grid;flex:none;place-items:center;width:30px;height:30px;border-radius:8px;background:var(--dsw-alias-bg-layer-3,#323232);color:var(--dsw-alias-label-secondary,#beb6b8)}
.dsw-ws-item[aria-checked="true"] .dsw-ws-glyph{color:var(--dsw-alias-brand-primary,#d97757)}
.dsw-ws-text{display:flex;flex:1;flex-direction:column;gap:4px;min-width:0}
.dsw-ws-name,.dsw-ws-sub{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dsw-ws-name{font-size:13px;font-weight:500;line-height:1.15}
.dsw-ws-sub{font-size:11.5px;line-height:1.15;color:var(--dsw-alias-label-tertiary,#9c9395)}
.dsw-ws-sub--warn{color:var(--dsw-alias-state-warn-label,#f59e0b)}
.dsw-ws-sub--error{color:var(--dsw-alias-label-error,#ef4444)}
.dsw-ws-act,.dsw-ws-act-spacer{flex:none;width:26px;height:26px}
.dsw-ws-act{display:grid;place-items:center;padding:0;border:0;border-radius:6px;background:transparent;color:var(--dsw-alias-label-tertiary,#9c9395);cursor:pointer;opacity:.7;transition:opacity .1s,background-color .1s,color .1s}
.dsw-ws-edit{opacity:0}
.dsw-ws-row:hover .dsw-ws-act,.dsw-ws-row:has(:focus-visible) .dsw-ws-act{opacity:.95}
.dsw-ws-act:hover,.dsw-ws-act:focus-visible{opacity:1}
.dsw-ws-act:hover{background:var(--dsw-alias-interactive-bg-active,rgba(255,255,255,.12));color:var(--dsw-alias-label-primary,#fdfdfd)}
.dsw-ws-row .dsw-ws-act[data-on]{opacity:1;color:var(--dsw-alias-brand-primary,#d97757)}
.dsw-ws-star{margin-right:4px}
.dsw-ws-divider{height:1px;margin:6px 4px;background:var(--dsw-alias-border-l1,rgba(255,255,255,.09))}
.dsw-ws-form{display:flex;flex-direction:column;gap:10px;padding:8px 8px 6px}
.dsw-ws-form-title{font-size:13px;font-weight:600;color:var(--dsw-alias-label-primary,#fdfdfd)}
.dsw-ws-field{display:flex;flex-direction:column;gap:5px}
.dsw-ws-field-label{font-size:11.5px;color:var(--dsw-alias-label-tertiary,#9c9395)}
.dsw-ws-input{box-sizing:border-box;width:100%;height:30px;padding:0 9px;border:1px solid var(--dsw-alias-border-l2,rgba(255,255,255,.18));border-radius:8px;background:var(--dsw-alias-bg-base,#191919);color:var(--dsw-alias-label-primary,#fdfdfd);font:inherit;outline:none;user-select:text}
.dsw-ws-input::placeholder{color:var(--dsw-alias-label-tertiary,#9c9395);opacity:.7}
.dsw-ws-input:focus{border-color:var(--dsw-alias-brand-primary,#d97757)}
.dsw-ws-input[aria-invalid="true"]{border-color:var(--dsw-alias-state-error-primary,#ef4444)}
.dsw-ws-error{margin-top:-4px;font-size:11.5px;line-height:1.3;color:var(--dsw-alias-label-error,#ef4444)}
.dsw-ws-form-actions{display:flex;align-items:center;gap:8px;margin-top:2px}
.dsw-ws-grow{flex:1}
.dsw-ws-bar{position:fixed;top:0;right:0;left:0;height:var(--dsh-windows-titlebar-height,40px);z-index:2147481999;background:var(--dsw-specific-sidebar-fill,#1f1f1f);pointer-events:auto;-webkit-app-region:drag}
html[${REMOTE_FLAG}] [data-windows-menu]{display:none!important}
.dsw-ws-stage{position:fixed;top:var(--dsh-windows-titlebar-height,40px);right:0;bottom:0;left:0;z-index:2147481999;background:var(--dsw-alias-bg-base,#191919);font-family:var(--dsw-font-family,system-ui,sans-serif);pointer-events:auto}
.dsw-ws-frame{display:block;width:100%;height:100%;border:0}
.dsw-ws-status{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:24px;text-align:center;background:var(--dsw-alias-bg-base,#191919);color:var(--dsw-alias-label-secondary,#beb6b8);font-size:13px;line-height:1.6}
.dsw-ws-status-title{font-size:14px;font-weight:500;color:var(--dsw-alias-label-primary,#fdfdfd)}
.dsw-ws-status-hint{color:var(--dsw-alias-label-tertiary,#9c9395)}
.dsw-ws-status-icon{display:grid;place-items:center;width:40px;height:40px;border-radius:12px;background:var(--dsw-alias-bg-layer-2,#282828);color:var(--dsw-alias-state-error-primary,#ef4444)}
.dsw-ws-actions{display:flex;gap:8px;margin-top:6px}
.dsw-ws-btn{height:30px;padding:0 14px;border:1px solid var(--dsw-alias-border-l2,rgba(255,255,255,.18));border-radius:8px;background:transparent;color:var(--dsw-alias-label-primary,#fdfdfd);font:inherit;cursor:pointer}
.dsw-ws-btn:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(255,255,255,.08))}
.dsw-ws-btn--primary{border-color:transparent;background:var(--dsw-alias-brand-primary,#d97757);color:#fff}
.dsw-ws-btn--primary:hover{background:var(--dsw-alias-brand-primary,#d97757);filter:brightness(1.08)}
.dsw-ws-link{margin-top:4px;padding:2px 4px;border:0;border-radius:4px;background:transparent;color:var(--dsw-alias-label-tertiary,#9c9395);font:inherit;font-size:12px;cursor:pointer}
.dsw-ws-link:hover{color:var(--dsw-alias-label-secondary,#beb6b8);text-decoration:underline}
.dsw-ws-link:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#d97757)}
.dsw-ws-link--danger{margin-top:0;color:var(--dsw-alias-label-error,#ef4444)}
.dsw-ws-link--danger:hover{color:var(--dsw-alias-label-error,#ef4444)}
.dsw-ws-spinner{width:20px;height:20px;border:2px solid var(--dsw-alias-border-l2,rgba(255,255,255,.18));border-top-color:var(--dsw-alias-brand-primary,#d97757);border-radius:50%;animation:dsw-ws-spin .8s linear infinite}
@keyframes dsw-ws-spin{to{transform:rotate(360deg)}}
@keyframes dsw-ws-pulse{50%{opacity:.35}}
@keyframes dsw-ws-pop{from{opacity:0;transform:translateY(-4px) scale(.98)}}
@media (max-width:800px){.dsw-ws-label{display:none}}
@media (prefers-reduced-motion:reduce){.dsw-ws-menu,.dsw-ws-spinner,.dsw-ws-dot--warn,.dsw-ws-refresh[data-busy] svg{animation:none}.dsw-ws-root{transition:none}}
`

    if (typeof document !== 'undefined') {
      const known = document.querySelector(`style[data-plugin-css=${JSON.stringify(STYLE_TAG)}]`)
      const tag = known === null ? document.createElement('style') : known
      tag.dataset.plugin = PACKAGE_ID
      tag.dataset.pluginCss = STYLE_TAG
      tag.textContent = css
      if (known === null) document.head.appendChild(tag)
    }

    const STRINGS = {
      zh: {
        local: '本地',
        localHint: '此电脑',
        menuLabel: '工作环境',
        switchTitle: label => `${label} · 切换工作环境`,
        refreshTitle: label => `刷新 ${label}`,
        connecting: '连接中…',
        unreachable: '无法连接',
        connectingTo: label => `正在连接 ${label}…`,
        cannotReach: label => `无法连接 ${label}`,
        checkRemote: '确认远程 DSH 正在运行，并且网络可达（例如 Tailscale 已连接）。',
        retry: '重试',
        useLocal: '使用本地',
        openAnyway: '仍要打开页面',
        webui: label => `${label} WebUI`,
        addRemote: '添加远程…',
        addTitle: '添加远程',
        editTitle: '编辑远程',
        address: '地址',
        addressPlaceholder: 'http://my-mac:3080/',
        name: '名称（可选）',
        namePlaceholder: '默认用地址里的主机名',
        invalidAddress: '请输入有效的 http:// 或 https:// 地址',
        save: '保存',
        cancel: '取消',
        remove: '删除',
        edit: label => `编辑 ${label}`,
        startup: label => `启动时默认进入 ${label}`,
      },
      en: {
        local: 'Local',
        localHint: 'This computer',
        menuLabel: 'Workspaces',
        switchTitle: label => `${label} · Switch workspace`,
        refreshTitle: label => `Reload ${label}`,
        connecting: 'Connecting…',
        unreachable: 'Unreachable',
        connectingTo: label => `Connecting to ${label}…`,
        cannotReach: label => `Can't reach ${label}`,
        checkRemote: 'Make sure the remote DSH is running and reachable (for example, Tailscale is connected).',
        retry: 'Retry',
        useLocal: 'Use local',
        openAnyway: 'Open anyway',
        webui: label => `${label} WebUI`,
        addRemote: 'Add remote…',
        addTitle: 'Add remote',
        editTitle: 'Edit remote',
        address: 'Address',
        addressPlaceholder: 'http://my-mac:3080/',
        name: 'Name (optional)',
        namePlaceholder: 'Defaults to the host name',
        invalidAddress: 'Enter a valid http:// or https:// address',
        save: 'Save',
        cancel: 'Cancel',
        remove: 'Remove',
        edit: label => `Edit ${label}`,
        startup: label => `Open ${label} on startup`,
      },
    }

    const iconProps = size => ({
      width: size, height: size, viewBox: '0 0 16 16', fill: 'none', stroke: 'currentColor',
      strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true', focusable: 'false',
    })
    const LaptopIcon = () => h('svg', iconProps(16),
      h('rect', { x: 3, y: 3.5, width: 10, height: 7, rx: 1.3 }),
      h('path', { d: 'M1.5 12.5h13' }))
    const MonitorIcon = () => h('svg', iconProps(16),
      h('rect', { x: 2, y: 2.5, width: 12, height: 8, rx: 1.3 }),
      h('path', { d: 'M6 13.5h4M8 10.5v3' }))
    const PlusIcon = () => h('svg', iconProps(16),
      h('path', { d: 'M8 3.25v9.5M3.25 8h9.5' }))
    const PencilIcon = () => h('svg', iconProps(14),
      h('path', { d: 'M2.6 13.4l.7-3L10.9 2.8a1.4 1.4 0 0 1 2 0l.3.3a1.4 1.4 0 0 1 0 2L5.6 12.7zM9.6 4.1l2.3 2.3' }))
    const StarIcon = ({ filled }) => h('svg', { ...iconProps(14), fill: filled ? 'currentColor' : 'none' },
      h('path', { d: 'M8 1.9l1.9 3.9 4.3.6-3.1 3 .7 4.3L8 11.7l-3.8 2 .7-4.3-3.1-3 4.3-.6z' }))
    const ChevronIcon = () => h('svg', { ...iconProps(12), className: 'dsw-ws-chevron' },
      h('path', { d: 'M4 6.25 8 9.75l4-3.5' }))
    const AlertIcon = () => h('svg', iconProps(20),
      h('circle', { cx: 8, cy: 8, r: 6.25 }),
      h('path', { d: 'M8 4.9v3.6M8 10.9v.1' }))
    const RefreshIcon = () => h('svg', iconProps(16),
      h('path', { d: 'M13.2 8A5.2 5.2 0 1 1 11.7 4.3' }),
      h('path', { d: 'M12.6 1.9v2.8H9.8' }))

    const parseAddress = value => {
      const raw = typeof value === 'string' ? value.trim() : ''
      if (raw === '') return null
      try {
        const url = new URL(/^[a-z][a-z\d+.-]*:\/\//i.test(raw) ? raw : `http://${raw}`)
        const web = url.protocol === 'http:' || url.protocol === 'https:'
        return web && url.hostname !== '' && url.username === '' && url.password === '' ? url : null
      } catch {
        return null
      }
    }

    const readSettings = () => {
      const empty = { remotes: [], startup: null }
      try {
        const stored = JSON.parse(readStoredSettings()) // LEGACY-MIGRATION: was window.localStorage.getItem(SETTINGS_KEY)
        if (stored === null || typeof stored !== 'object' || !Array.isArray(stored.remotes)) return empty
        const remotes = []
        for (const item of stored.remotes) {
          const url = item === null || typeof item !== 'object' ? null : parseAddress(item.url)
          if (url === null || typeof item.id !== 'string' || item.id === '' || item.id === LOCAL_ID) continue
          if (remotes.some(known => known.id === item.id)) continue
          const label = typeof item.label === 'string' ? item.label.trim().slice(0, MAX_LABEL_LENGTH) : ''
          remotes.push({ id: item.id, label: label === '' ? url.hostname : label, url: url.href, host: url.host })
        }
        const startup = stored.startup === LOCAL_ID || remotes.some(known => known.id === stored.startup) ? stored.startup : null
        return { remotes, startup }
      } catch {
        return empty
      }
    }
    const writeSettings = settings => {
      try {
        window.localStorage.setItem(SETTINGS_KEY, JSON.stringify({
          version: 1,
          remotes: settings.remotes.map(({ id, label, url }) => ({ id, label, url })),
          startup: settings.startup,
        }))
      } catch {
        return
      }
    }
    const createId = () => `remote-${Math.random().toString(36).slice(2, 8)}${Date.now().toString(36).slice(-4)}`

    const defaultTarget = settings => {
      if (settings.startup !== null) return settings.startup
      return settings.remotes.length > 0 ? settings.remotes[0].id : LOCAL_ID
    }
    const validTarget = (settings, id) => id === LOCAL_ID || settings.remotes.some(remote => remote.id === id)
    const readTarget = settings => {
      try {
        const stored = window.sessionStorage.getItem(TARGET_KEY)
        if (stored !== null && validTarget(settings, stored)) return stored
      } catch {
        return defaultTarget(settings)
      }
      return defaultTarget(settings)
    }
    const writeTarget = target => {
      try {
        window.sessionStorage.setItem(TARGET_KEY, target)
      } catch {
        return
      }
    }

    const readEnvironment = () => ({
      language: /^zh/i.test(document.documentElement.lang || navigator.language || '') ? 'zh' : 'en',
      titlebar: document.documentElement.hasAttribute('data-windows-titlebar'),
    })

    const controlsEdge = () => {
      const width = document.documentElement.clientWidth
      const overlay = navigator.windowControlsOverlay
      if (overlay && overlay.visible) {
        const area = overlay.getTitlebarAreaRect()
        const edge = area.x + area.width
        if (edge > width / 2 && edge <= width) return edge
      }
      return width - CONTROLS_WIDTH
    }

    const smallRect = element => {
      const rect = element.getBoundingClientRect()
      return rect.width > 0 && rect.width <= 280 && rect.height > 0 && rect.height <= 48 ? rect : null
    }

    const textRect = (element, x) => {
      for (const node of element.childNodes) {
        if (node.nodeType !== 3 || node.nodeValue.trim() === '') continue
        const range = document.createRange()
        range.selectNodeContents(node)
        for (const rect of range.getClientRects()) {
          if (rect.width > 0 && x >= rect.left - 2 && x <= rect.right + 2) return rect
        }
      }
      return null
    }

    const obstacleAt = x => {
      for (const element of document.elementsFromPoint(x, SCAN_Y)) {
        if (element.closest('[data-dsh-portal]') !== null) continue
        const control = element.closest(CONTROL_SELECTOR)
        const controlRect = control === null ? null : smallRect(control)
        if (controlRect !== null) return controlRect
        const content = element.shadowRoot !== null ? element : element.closest(CONTENT_SELECTOR)
        const contentRect = content === null ? null : smallRect(content)
        if (contentRect !== null) return contentRect
        return textRect(element, x)
      }
      return null
    }

    const findSlot = () => {
      const edge = controlsEdge()
      const limit = Math.max(0, edge - SCAN_SPAN)
      let freeRight = edge
      let x = edge - 1
      while (x > limit) {
        const obstacle = obstacleAt(x)
        if (obstacle === null) {
          if (freeRight - x >= FULL_NEED) return { freeRight, compact: false }
          x -= SCAN_STEP
          continue
        }
        if (freeRight - Math.min(obstacle.right, freeRight) >= COMPACT_NEED) return { freeRight, compact: true }
        freeRight = Math.min(obstacle.left, x)
        x = Math.floor(freeRight) - 1
      }
      if (freeRight - limit >= COMPACT_NEED) return { freeRight, compact: freeRight - limit < FULL_NEED }
      return null
    }

    const measurePlacement = () => {
      try {
        const slot = findSlot()
        if (slot === null) return { right: DEFAULT_OFFSET, compact: true }
        return { right: Math.round(document.documentElement.clientWidth - slot.freeRight + SLOT_GAP), compact: slot.compact }
      } catch {
        return { right: DEFAULT_OFFSET, compact: false }
      }
    }

    const edgePlacement = () => {
      try {
        return { right: Math.round(document.documentElement.clientWidth - controlsEdge() + SLOT_GAP), compact: false }
      } catch {
        return { right: DEFAULT_OFFSET, compact: false }
      }
    }

    function useEnvironment() {
      const [environment, setEnvironment] = React.useState(readEnvironment)
      React.useEffect(() => {
        const update = () => setEnvironment(previous => {
          const next = readEnvironment()
          return previous.language === next.language && previous.titlebar === next.titlebar ? previous : next
        })
        update()
        const observer = new MutationObserver(update)
        observer.observe(document.documentElement, { attributes: true, attributeFilter: ['lang', 'data-windows-titlebar'] })
        return () => observer.disconnect()
      }, [])
      return environment
    }

    function RemoteStage({ remote, visible, reload, strings, onStage, onUseLocal }) {
      const [stage, setStage] = React.useState('loading')
      const [attempt, setAttempt] = React.useState(0)
      const probeRef = React.useRef('pending')
      const forcedRef = React.useRef(false)
      const visibleRef = React.useRef(visible)
      const stageRef = React.useRef(stage)
      const reloadRef = React.useRef(reload)
      stageRef.current = stage

      const retry = () => {
        setStage('loading')
        setAttempt(value => value + 1)
      }

      React.useEffect(() => {
        if (reload !== reloadRef.current) retry()
        reloadRef.current = reload
      }, [reload])

      React.useEffect(() => {
        onStage(remote.id, stage)
      }, [stage])

      React.useEffect(() => () => onStage(remote.id, null), [])

      React.useEffect(() => {
        let active = true
        let timedOut = false
        const controller = new AbortController()
        const timer = window.setTimeout(() => {
          timedOut = true
          controller.abort()
        }, PROBE_TIMEOUT_MS)
        probeRef.current = 'pending'
        forcedRef.current = false
        fetch(remote.url, { mode: 'no-cors', cache: 'no-store', credentials: 'omit', signal: controller.signal }).then(
          () => { if (active) probeRef.current = 'up' },
          () => {
            if (!active || (timedOut && stageRef.current === 'ready')) return
            probeRef.current = 'down'
            if (!forcedRef.current) setStage('failed')
          },
        )
        return () => {
          active = false
          window.clearTimeout(timer)
          controller.abort()
        }
      }, [attempt])

      React.useEffect(() => {
        if (stage !== 'loading') return
        const timer = window.setTimeout(() => setStage('failed'), LOAD_TIMEOUT_MS)
        return () => window.clearTimeout(timer)
      }, [stage, attempt])

      React.useEffect(() => {
        if (visible && !visibleRef.current && stageRef.current === 'failed') retry()
        visibleRef.current = visible
      }, [visible])

      const openAnyway = () => {
        forcedRef.current = true
        setStage('ready')
      }
      const onFrameLoad = () => {
        if (probeRef.current === 'down' && !forcedRef.current) return
        setStage('ready')
      }

      return h('section', {
        className: 'dsw-ws-stage', 'data-dsh-portal': 'remote', 'aria-label': strings.webui(remote.label),
        'aria-hidden': !visible, style: { display: visible ? 'block' : 'none' },
      },
        h('iframe', {
          key: attempt, className: 'dsw-ws-frame', src: remote.url, title: strings.webui(remote.label),
          allow: 'clipboard-read; clipboard-write', onLoad: onFrameLoad,
        }),
        stage === 'ready' ? null : h('div', { className: 'dsw-ws-status', role: 'status' },
          stage === 'loading' ? h('span', { className: 'dsw-ws-spinner', 'aria-hidden': 'true' }) : null,
          stage === 'failed' ? h('span', { className: 'dsw-ws-status-icon' }, h(AlertIcon)) : null,
          h('div', { className: 'dsw-ws-status-title' }, stage === 'failed' ? strings.cannotReach(remote.label) : strings.connectingTo(remote.label)),
          stage === 'failed' ? h('div', { className: 'dsw-ws-status-hint' }, strings.checkRemote) : null,
          stage === 'failed' ? h('div', { className: 'dsw-ws-actions' },
            h('button', { type: 'button', className: 'dsw-ws-btn dsw-ws-btn--primary', onClick: retry }, strings.retry),
            h('button', { type: 'button', className: 'dsw-ws-btn', onClick: onUseLocal }, strings.useLocal),
          ) : null,
          stage === 'failed' ? h('button', { type: 'button', className: 'dsw-ws-link', onClick: openAnyway }, strings.openAnyway) : null,
        ),
      )
    }

    function RemoteForm({ strings, remote, onSave, onRemove, onCancel }) {
      const [address, setAddress] = React.useState(remote === null ? '' : remote.url)
      const [name, setName] = React.useState(remote === null ? '' : remote.label)
      const [invalid, setInvalid] = React.useState(false)
      const addressRef = React.useRef(null)

      const submit = event => {
        event.preventDefault()
        const url = parseAddress(address)
        if (url === null) {
          setInvalid(true)
          if (addressRef.current) addressRef.current.focus()
          return
        }
        const label = name.trim().slice(0, MAX_LABEL_LENGTH)
        onSave({ id: remote === null ? null : remote.id, label: label === '' ? url.hostname : label, url: url.href })
      }

      return h('form', { className: 'dsw-ws-form', noValidate: true, onSubmit: submit },
        h('div', { className: 'dsw-ws-form-title' }, remote === null ? strings.addTitle : strings.editTitle),
        h('label', { className: 'dsw-ws-field' },
          h('span', { className: 'dsw-ws-field-label' }, strings.address),
          h('input', {
            ref: addressRef, className: 'dsw-ws-input', type: 'text', value: address, placeholder: strings.addressPlaceholder,
            spellCheck: false, autoComplete: 'off', autoCapitalize: 'off', inputMode: 'url', 'aria-invalid': invalid,
            onChange: event => { setAddress(event.target.value); setInvalid(false) },
          }),
        ),
        invalid ? h('div', { className: 'dsw-ws-error', role: 'alert' }, strings.invalidAddress) : null,
        h('label', { className: 'dsw-ws-field' },
          h('span', { className: 'dsw-ws-field-label' }, strings.name),
          h('input', {
            className: 'dsw-ws-input', type: 'text', value: name, placeholder: strings.namePlaceholder,
            spellCheck: false, autoComplete: 'off', maxLength: MAX_LABEL_LENGTH,
            onChange: event => setName(event.target.value),
          }),
        ),
        h('div', { className: 'dsw-ws-form-actions' },
          remote === null ? null : h('button', { type: 'button', className: 'dsw-ws-link dsw-ws-link--danger', onClick: () => onRemove(remote.id) }, strings.remove),
          h('span', { className: 'dsw-ws-grow' }),
          h('button', { type: 'button', className: 'dsw-ws-btn', onClick: onCancel }, strings.cancel),
          h('button', { type: 'submit', className: 'dsw-ws-btn dsw-ws-btn--primary' }, strings.save),
        ),
      )
    }

    function Portal({ strings }) {
      const [settings, setSettings] = React.useState(readSettings)
      const [target, setTarget] = React.useState(() => readTarget(settings))
      const [visited, setVisited] = React.useState([])
      const [stages, setStages] = React.useState({})
      const [reloads, setReloads] = React.useState({})
      const [open, setOpen] = React.useState(false)
      const [view, setView] = React.useState(null)
      const [menuStart, setMenuStart] = React.useState(false)
      const [placement, setPlacement] = React.useState({ right: DEFAULT_OFFSET, compact: false })
      const triggerRef = React.useRef(null)
      const menuRef = React.useRef(null)

      const activeId = validTarget(settings, target) ? target : defaultTarget(settings)
      const startupId = defaultTarget(settings)
      const activeRemote = settings.remotes.find(remote => remote.id === activeId) || null
      const remoteActive = activeRemote !== null
      const mountedRemotes = settings.remotes.filter(remote => remote.id === activeId || visited.includes(remote.id))
      const editingRemote = view !== null && view !== 'add' ? settings.remotes.find(remote => remote.id === view.id) || null : null
      const formOpen = view === 'add' || editingRemote !== null
      const entries = [
        ...settings.remotes.map(remote => ({ id: remote.id, kind: 'remote', label: remote.label, hint: remote.host, Icon: LaptopIcon })),
        { id: LOCAL_ID, kind: 'local', label: strings.local, hint: strings.localHint, Icon: MonitorIcon },
      ]
      const current = entries.find(entry => entry.id === activeId)
      const activeStage = activeRemote === null ? undefined : stages[activeRemote.id]
      const activeTone = activeStage === 'failed' ? 'error' : activeStage === 'loading' ? 'warn' : null

      const reportStage = React.useCallback((id, value) => {
        setStages(previous => {
          if (value === null) {
            if (!(id in previous)) return previous
            const next = { ...previous }
            delete next[id]
            return next
          }
          return previous[id] === value ? previous : { ...previous, [id]: value }
        })
      }, [])

      React.useLayoutEffect(() => {
        const update = () => {
          if (document.hidden) return
          const next = remoteActive ? edgePlacement() : measurePlacement()
          setPlacement(previous => (previous.right === next.right && previous.compact === next.compact ? previous : next))
        }
        update()
        const timer = window.setInterval(update, MEASURE_INTERVAL_MS)
        window.addEventListener('resize', update)
        return () => {
          window.clearInterval(timer)
          window.removeEventListener('resize', update)
        }
      }, [remoteActive])

      React.useLayoutEffect(() => {
        if (!remoteActive) return undefined
        document.documentElement.setAttribute(REMOTE_FLAG, '')
        return () => document.documentElement.removeAttribute(REMOTE_FLAG)
      }, [remoteActive])

      React.useEffect(() => {
        const onStorage = event => {
          if (event.storageArea === window.localStorage && (event.key === null || event.key === SETTINGS_KEY)) setSettings(readSettings())
        }
        window.addEventListener('storage', onStorage)
        return () => window.removeEventListener('storage', onStorage)
      }, [])

      React.useEffect(() => {
        if (!open) setView(null)
      }, [open])

      React.useEffect(() => {
        if (activeId !== LOCAL_ID) setVisited(previous => (previous.includes(activeId) ? previous : [...previous, activeId]))
      }, [activeId])

      React.useLayoutEffect(() => {
        if (!open || triggerRef.current === null) return
        setMenuStart(triggerRef.current.getBoundingClientRect().right < MENU_WIDTH + SLOT_GAP)
      }, [open])

      React.useEffect(() => {
        if (!open || menuRef.current === null) return
        const menu = menuRef.current
        const first = formOpen
          ? menu.querySelector('input')
          : menu.querySelector('[role="menuitemradio"][aria-checked="true"]') || menu.querySelector('[role^="menuitem"]')
        if (first) first.focus()
      }, [open, formOpen])

      React.useEffect(() => {
        if (!open) return
        const onKeyDown = event => {
          if (event.key !== 'Escape') return
          event.preventDefault()
          if (formOpen) {
            setView(null)
            return
          }
          setOpen(false)
          if (triggerRef.current) triggerRef.current.focus()
        }
        document.addEventListener('keydown', onKeyDown, true)
        return () => document.removeEventListener('keydown', onKeyDown, true)
      }, [open, formOpen])

      const focusTrigger = () => {
        if (triggerRef.current) triggerRef.current.focus()
      }
      const update = change => {
        const next = change(readSettings())
        writeSettings(next)
        setSettings(next)
      }
      const choose = id => {
        setOpen(false)
        setTarget(id)
        writeTarget(id)
        focusTrigger()
      }
      const reload = id => setReloads(previous => ({ ...previous, [id]: (previous[id] || 0) + 1 }))
      const saveRemote = draft => {
        const host = new URL(draft.url).host
        let selectId = null
        update(known => {
          if (draft.id !== null) {
            return { ...known, remotes: known.remotes.map(remote => (remote.id === draft.id ? { ...remote, label: draft.label, url: draft.url, host } : remote)) }
          }
          const existing = known.remotes.find(remote => remote.url === draft.url)
          selectId = existing ? existing.id : createId()
          if (existing) return known
          return { ...known, remotes: [...known.remotes, { id: selectId, label: draft.label, url: draft.url, host }] }
        })
        if (selectId === null) {
          setOpen(false)
          focusTrigger()
        } else {
          choose(selectId)
        }
      }
      const removeRemote = id => {
        update(known => ({
          remotes: known.remotes.filter(remote => remote.id !== id),
          startup: known.startup === id ? null : known.startup,
        }))
        setVisited(previous => previous.filter(item => item !== id))
        if (activeId === id) {
          choose(LOCAL_ID)
        } else {
          setOpen(false)
          focusTrigger()
        }
      }
      const pinStartup = id => update(known => ({ ...known, startup: id }))

      const onMenuKeyDown = event => {
        if (formOpen || !['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key) || !menuRef.current) return
        event.preventDefault()
        const items = Array.from(menuRef.current.querySelectorAll('[role^="menuitem"]'))
        const index = items.indexOf(document.activeElement)
        let next = index
        if (event.key === 'Home') next = 0
        else if (event.key === 'End') next = items.length - 1
        else next = (index + (event.key === 'ArrowDown' ? 1 : items.length - 1)) % items.length
        items[next].focus()
      }
      const hintOf = entry => {
        if (entry.kind === 'remote' && stages[entry.id] === 'failed') return { text: strings.unreachable, tone: 'error' }
        if (entry.kind === 'remote' && stages[entry.id] === 'loading') return { text: strings.connecting, tone: 'warn' }
        return { text: entry.hint, tone: null }
      }

      const renderRow = entry => {
        const active = entry.id === activeId
        const pinned = entry.id === startupId
        const hint = hintOf(entry)
        return h('div', { key: entry.id, className: 'dsw-ws-row', role: 'none' },
          h('button', {
            type: 'button', role: 'menuitemradio', 'aria-checked': active, className: 'dsw-ws-item', onClick: () => choose(entry.id),
          },
            h('span', { className: 'dsw-ws-glyph' }, h(entry.Icon)),
            h('span', { className: 'dsw-ws-text' },
              h('span', { className: 'dsw-ws-name' }, entry.label),
              h('span', { className: hint.tone ? `dsw-ws-sub dsw-ws-sub--${hint.tone}` : 'dsw-ws-sub' }, hint.text),
            ),
          ),
          entry.kind === 'remote'
            ? h('button', {
              type: 'button', role: 'menuitem', className: 'dsw-ws-act dsw-ws-edit', title: strings.edit(entry.label), 'aria-label': strings.edit(entry.label),
              onClick: () => setView({ id: entry.id }),
            }, h(PencilIcon))
            : h('span', { className: 'dsw-ws-act-spacer', 'aria-hidden': 'true' }),
          h('button', {
            type: 'button', role: 'menuitemcheckbox', 'aria-checked': pinned, 'data-on': pinned ? 'true' : undefined,
            className: 'dsw-ws-act dsw-ws-star', title: strings.startup(entry.label), 'aria-label': strings.startup(entry.label),
            onClick: () => pinStartup(entry.id),
          }, h(StarIcon, { filled: pinned })),
        )
      }

      return h(React.Fragment, null,
        remoteActive ? h('div', { className: 'dsw-ws-bar', 'data-dsh-portal': 'bar', 'aria-hidden': 'true' }) : null,
        open ? h('div', {
          className: 'dsw-ws-backdrop',
          'data-dsh-portal': 'backdrop',
          onPointerDown: () => setOpen(false),
          onContextMenu: event => { event.preventDefault(); setOpen(false) },
        }) : null,
        h('div', {
          className: 'dsw-ws-root', 'data-dsh-portal': 'root', 'data-compact': placement.compact ? 'true' : undefined,
          'data-remote': remoteActive ? 'true' : undefined,
          style: { right: placement.right },
        },
          remoteActive ? h('button', {
            type: 'button', className: 'dsw-ws-refresh', title: strings.refreshTitle(current.label), 'aria-label': strings.refreshTitle(current.label),
            'data-busy': activeStage === 'loading' ? 'true' : undefined, onClick: () => reload(activeRemote.id),
          }, h(RefreshIcon)) : null,
          h('button', {
            ref: triggerRef, type: 'button', className: 'dsw-ws-trigger', title: strings.switchTitle(current.label),
            'aria-label': strings.switchTitle(current.label),
            'aria-haspopup': 'menu', 'aria-expanded': open, onClick: () => setOpen(value => !value),
          },
            h(current.Icon),
            h('span', { className: 'dsw-ws-label' }, current.label),
            activeTone ? h('span', { className: `dsw-ws-dot dsw-ws-dot--${activeTone}`, 'aria-hidden': 'true' }) : null,
            h(ChevronIcon),
          ),
          open ? h('div', {
            ref: menuRef, className: 'dsw-ws-menu', role: formOpen ? 'dialog' : 'menu',
            'aria-label': formOpen ? (editingRemote === null ? strings.addTitle : strings.editTitle) : strings.menuLabel,
            'data-start': menuStart ? 'true' : undefined,
            onKeyDown: onMenuKeyDown,
          },
            formOpen
              ? h(RemoteForm, {
                key: editingRemote === null ? 'add' : editingRemote.id, strings, remote: editingRemote,
                onSave: saveRemote, onRemove: removeRemote, onCancel: () => setView(null),
              })
              : h(React.Fragment, null,
                entries.map(renderRow),
                h('div', { className: 'dsw-ws-divider', role: 'separator' }),
                h('div', { className: 'dsw-ws-row', role: 'none' },
                  h('button', { type: 'button', role: 'menuitem', className: 'dsw-ws-item', onClick: () => setView('add') },
                    h('span', { className: 'dsw-ws-glyph' }, h(PlusIcon)),
                    h('span', { className: 'dsw-ws-text' }, h('span', { className: 'dsw-ws-name' }, strings.addRemote)),
                  ),
                ),
              ),
          ) : null,
        ),
        mountedRemotes.map(remote => h(RemoteStage, {
          key: `${remote.id}|${remote.url}`, remote, visible: remote.id === activeId, reload: reloads[remote.id] || 0, strings,
          onStage: reportStage, onUseLocal: () => choose(LOCAL_ID),
        })),
      )
    }

    function Gate() {
      const environment = useEnvironment()
      if (!environment.titlebar) return null
      return ReactDOM.createPortal(h(Portal, { strings: STRINGS[environment.language] }), document.body)
    }

    exports.apply = ctx => {
      if (window.location.protocol !== 'dsh-app:') return
      ctx.slots.inject('shell.overlay', () => ctx.slots.register(
        { name: 'shell.overlay', id: 'portal', order: -100 }, Gate,
      ))
    }
    exports.inject = ['slots']
    return module.exports
  },
})
