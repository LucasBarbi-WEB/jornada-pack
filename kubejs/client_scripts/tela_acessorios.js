// Tela de acessórios (Accessories, que vem dentro do Aether): com o Sodium novo, desenhar um acessório equipado dá erro e a tela fica preta e vazia.
// O erro está no efeito que clareia o acessório sob o mouse. Este aviso interno (só vale na tela) é desligado logo antes de desenhar o jogador:
// o acessório passa a ser desenhado do jeito normal, sem esse efeito. Fora da tela, nada muda.
if (Platform.isLoaded('accessories')) {
  var TA_MARCA = Java.loadClass('io.wispforest.accessories.client.gui.AccessoriesScreenBase').IS_RENDERING_UI_ENTITY, TA_ERRO = false
  NativeEvents.onEvent('net.neoforged.neoforge.client.event.RenderPlayerEvent$Pre', function (event) {
    if (TA_ERRO) return
    try { if (TA_MARCA.isTrue()) TA_MARCA.setFalse() } catch (e) { TA_ERRO = true; console.error('[Acessórios] ' + e) }
  })
}
