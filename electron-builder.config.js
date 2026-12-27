module.exports = {
  appId: "com.dunkinglobal.ccbenefittracker",
  productName: "Credit Card Benefit Tracker",
  directories: { output: "dist-installer" },
  files: [
    "dist/**/*",
    "electron/dist/**/*",
    "node_modules/**/*",
    "!node_modules/*/{CHANGELOG.md,README.md,readme.md}",
    "!node_modules/*/{test,__tests__,tests,example,examples}",
    "!node_modules/.bin",
    // Never ship a local build: better-sqlite3 prefers build/Release over the
    // published binaries in prebuilds/ when both exist.
    "!node_modules/better-sqlite3/{build,deps,src}"
  ],
  asar: true,
  asarUnpack: [
    "node_modules/better-sqlite3/prebuilds/*.node",
    "electron/dist/preload.js"
  ],
  extraResources: [
    { from: "assets", to: "assets" }
  ],
  npmRebuild: false,
  win: {
    // Named explicitly because ${platform} means the build host, not the target.
    files: ["!node_modules/better-sqlite3/prebuilds/!(win32-x64.node)"],
    target: [
      { target: "zip", arch: ["x64"] },
      { target: "nsis", arch: ["x64"] }
    ],
    icon: "assets/icon.ico",
    requestedExecutionLevel: "asInvoker",
    forceCodeSigning: !!process.env.CSC_LINK,
    // signAndEditExecutable must be true so electron-builder rewrites the
    // Credit Card Benefit Tracker.exe icon resource with assets/icon.ico.
    // We still handle Authenticode signing ourselves via osslsigncode after
    // the build, so we disable only the code-signing part via signExecutable.
    signAndEditExecutable: true,
    signExecutable: true
  },
  nsis: {
    oneClick: false,
    allowToChangeInstallationDirectory: true,
    perMachine: false,
    allowElevation: false,
    createDesktopShortcut: true,
    createStartMenuShortcut: true,
    shortcutName: "Credit Card Benefit Tracker",
    deleteAppDataOnUninstall: false,
    installerIcon: "assets/icon.ico",
    uninstallerIcon: "assets/icon.ico",
    installerHeaderIcon: "assets/icon.ico",
    include: "scripts/installer.nsh"
  },
  mac: {
    target: "dmg",
    icon: "assets/icon.png"
  },
  linux: {
    target: "AppImage",
    icon: "assets/icon.png"
  }
}
