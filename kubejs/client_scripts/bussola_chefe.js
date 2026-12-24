// Bússola (Sappy's Compass) desce só enquanto há barra de chefe na tela e volta ao topo quando ela some.
// As barras enfeitadas de chefes de mod (Iron's Spells, Cataclysm...) são mais altas que as normais,
// então a distância do topo é ajustada aqui pelo número de barras.
var BC = { t: 0, atual: -1, cfg: null, int: null, falhou: false }
var BC_TOPO = 6          // sem chefe (igual ao config)
var BC_POR_BARRA = 34    // espaço por barra enfeitada

ClientEvents.tick(function (event) {
  BC.t++
  if (BC.t % 5 != 0 || BC.falhou) return
  try {
    if (!BC.cfg) { BC.cfg = Java.loadClass('com.sappyeddie.sappycompass.Config'); BC.int = Java.loadClass('java.lang.Integer') }
    var mc = Client
    var n = 0
    try { n = Number(mc.gui.getBossOverlay().events.size()) } catch (e1) { n = 0 }
    var alvo = n > 0 ? BC_TOPO + BC_POR_BARRA * Math.min(n, 3) : BC_TOPO
    if (alvo != BC.atual) {
      // o config da bússola guarda Integer: número do JavaScript vira Double e derruba o jogo, então converte antes
      BC.cfg.Y_OFFSET.set(BC.int.valueOf(Math.round(alvo))); BC.atual = alvo
      var lido = Number(BC.cfg.Y_OFFSET.get())
      console.info('[Bussola] barras de chefe: ' + n + ' -> distância do topo ' + alvo + (lido == alvo ? ' (OK)' : ' (FALHOU: config ficou ' + lido + ')'))
    }
  } catch (e) { BC.falhou = true; console.warn('[Bussola] não consegui ajustar: ' + e) }
})
