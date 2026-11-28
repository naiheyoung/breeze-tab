const MENU_ID = 'view-in-npm-repo'
const URL_NPM = ['https://www.npmjs.com/package/', 'https://npmx.dev/package/']
const repos = [
  {
    id: 'with-npm',
    title: 'npm',
    url: 'https://www.npmjs.com/package/'
  },
  {
    id: 'with-npmx',
    title: 'npmx',
    url: 'https://npmx.dev/package/'
  }
]

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({
      id: MENU_ID,
      title: 'View the package',
      contexts: ['selection']
    })
    repos.forEach(repo => {
      chrome.contextMenus.create({
        id: repo.id,
        title: repo.title,
        parentId: MENU_ID,
        contexts: ['selection']
      })
    })
  })
})

chrome.contextMenus.onClicked.addListener(info => {
  if (info.parentMenuItemId !== MENU_ID || !info.selectionText?.trim()) return
  const repoUrl = repos.find(repo => repo.id === info.menuItemId)?.url
  if (!repoUrl) return
  chrome.tabs.create({
    url: repoUrl + encodeURIComponent(info.selectionText.trim())
  })
})
