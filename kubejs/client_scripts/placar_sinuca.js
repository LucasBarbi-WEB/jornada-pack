// O placar da sinuca (mod Pool Table) nasce fixo no canto de cima, à esquerda, em cima do minimapa, e o mod não tem opção de posição.
// Aqui a camada dele é desenhada em duas partes: o placar desce para baixo do minimapa; a barra de força e as dicas ficam no lugar.
var PS = { erro: false }
var PS_MAPA = 330                   // o minimapa com as coordenadas ocupa até aqui, em pixels da tela (não muda com a escala da interface)
var PS_LARG = 158, PS_ALT = 90      // espaço que o mod usa para o placar, a partir do canto
NativeEvents.onEvent('net.neoforged.neoforge.client.event.RenderGuiLayerEvent$Pre', function (event) {
  if (PS.erro || event.getName().getNamespace() != 'pooltable') return
  var g = event.getGuiGraphics(), preso = false, movido = false
  try {
    var alt = g.guiHeight(), larg = g.guiWidth(), camada = event.getLayer(), dt = event.getPartialTick()
    var desce = Math.floor(Math.min(alt - PS_ALT - 30, Math.max(alt / 2 - 40, PS_MAPA / Client.getWindow().getGuiScale())))
    if (desce < 20) return
    g.enableScissor(0, PS_ALT, larg, alt); preso = true
    camada.render(g, dt)
    g.disableScissor(); preso = false
    g.enableScissor(0, desce, PS_LARG, desce + PS_ALT); preso = true
    g.pose().pushPose(); movido = true
    g.pose()['translate(double,double,double)'](0, desce, 0)
    camada.render(g, dt)
    g.pose().popPose(); movido = false
    g.disableScissor(); preso = false
    event.setCanceled(true)
  } catch (e) {                     // qualquer problema: volta a ser desenhado pelo mod, no lugar original
    PS.erro = true; console.error('[Placar da sinuca] ' + e)
    if (movido) g.pose().popPose()
    if (preso) g.disableScissor()
  }
})
