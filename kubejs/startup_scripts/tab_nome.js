// Nome de cada jogador no TAB: o server_scripts/tab.js monta o texto e guarda em global.tabNomes; aqui ele só é entregue ao jogo.
if (!global.tabNomes) global.tabNomes = {}      // só script de início pode criar coisas no global
NativeEvents.onEvent('net.neoforged.neoforge.event.entity.player.PlayerEvent$TabListNameFormat', event => {
  try {
    var n = global.tabNomes[String(event.getEntity().getGameProfile().getName())]
    if (n) event.setDisplayName(n)
  } catch (e) { if (!global.tabErro) { global.tabErro = true; console.error('[TAB] nome: ' + e) } }
})
