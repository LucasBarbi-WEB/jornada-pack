// Ajustes que o pack faz uma vez só no jogo de cada um (a atualização não mexe no options.txt de quem já instalou).
// Só muda a tecla se ela ainda estiver no padrão do mod: quem já trocou fica como deixou. O que já foi feito fica anotado
// em kubejs/config/ajustes_do_pack.json, então depois disso cada um muda o que quiser e o pack não desfaz.
var TC = { fim: false }
var TC_ARQ = 'kubejs/config/ajustes_do_pack.json'
var TC_TECLAS = [                 // [tecla do mod, tecla padrão, tecla nova]: sem a nova, fica sem tecla
  ['gui.xaero_pac_key_open_party_screen', 'key.keyboard.g'],   // times do Open Parties: desligados no servidor
  ['key.voice_chat_group', 'key.keyboard.g'],                  // grupo de voz: vem com o /grupo
  ['key.curios.open.desc', 'key.keyboard.g', 'key.keyboard.j'], // acessórios: no G piscavam antes do menu da arma
  // o V fica só para conjurar magia (Iron's Spells); as que dependem de item raro na mão continuam nele
  ['key.voice_chat', 'key.keyboard.v', 'key.keyboard.comma'],                    // menu de voz
  ['key.lightmanscurrency.open_wallet', 'key.keyboard.v', 'key.keyboard.period'], // carteira
  ['supplementaries.keybind.quiver', 'key.keyboard.v', 'key.keyboard.semicolon'], // aljava
  ['key.ars_nouveau.selection_hud', 'key.keyboard.v', 'key.keyboard.grave.accent'], // roda de magias do Ars Nouveau
  ['key.cataclysm.ability', 'key.keyboard.v', 'key.keyboard.x'],                 // habilidades de itens do Cataclysm
  ['key.cataclysm.boots_ability', 'key.keyboard.v', 'key.keyboard.x'],
  // R só recarrega a arma; a roda de magias do Iron's Spells vai para o H, que fica só dela
  ['key.irons_spellbooks.spell_wheel', 'key.keyboard.r', 'key.keyboard.h'],
  ['accessories.key.open_accessories_screen', 'key.keyboard.h'],
  ['key.hide_icons', 'key.keyboard.h'],                        // esconder os ícones de voz
  ['key.mekanism.key_hud', 'key.keyboard.h'],
  // K só abre as habilidades
  ['iris.keybind.toggleShaders', 'key.keyboard.k'],
  ['key.weaponsequipment.open_config', 'key.keyboard.k'],
  ['key.kubejs.kubedex', 'key.keyboard.k'],
  // B só abre a mochila (ponto novo no mapa: pela lista do U ou clicando no mapa)
  ['gui.xaero_new_waypoint', 'key.keyboard.b'],
  // M só abre o mapa; mutar o microfone vai para o N, que deixa de desligar a voz inteira
  ['key.disable_voice_chat', 'key.keyboard.n'],
  ['key.mute_microphone', 'key.keyboard.m', 'key.keyboard.n'],
  // Y e Z: telas de configuração que abriam junto com habilidades de equipamento
  ['gui.xaero_minimap_settings', 'key.keyboard.y'],
  ['key.zandercore.open_pinned_config', 'key.keyboard.z'],
  ['iris.keybind.reload', 'key.keyboard.r']                    // recarregava os shaders ao recarregar a arma
]
var TC_VOZ = ['-4', '110']             // x negativo: a partir da direita
function tcInt(n) { return Java.loadClass('java.lang.Integer')['valueOf(java.lang.String)']('' + n) }   // o mod só aceita inteiro
function tcAjustar() {
  var feito = {}, mudou = false, lido = null
  try { lido = JsonIO.read(TC_ARQ) } catch (e0) {}
  if (lido) Object.keys(lido).forEach(function (k) { feito[k] = true })
  var ks = Client.options.keyMappings, porNome = {}, IC = Java.loadClass('com.mojang.blaze3d.platform.InputConstants')
  for (var i = 0; i < ks.length; i++) porNome[String(ks[i].getName())] = ks[i]
  TC_TECLAS.forEach(function (t) {
    if (feito[t[0]]) return
    var k = porNome[t[0]]
    if (k && String(k.saveString()).split(':')[0] == t[1]) k.setKey(t[2] ? IC.getKey(t[2]) : IC.UNKNOWN)
    feito[t[0]] = true; mudou = true
  })
  if (!feito.voz_cabecas && Platform.isLoaded('voicechat')) {   // as cabeças da voz do grupo ficavam em cima do minimapa: vão para a direita, abaixo dos efeitos
    var cfg = Java.loadClass('de.maxhenkel.voicechat.VoicechatClient').CLIENT_CONFIG
    if (cfg) {
      if (cfg.groupPlayerIconPosX.get() == 4 && cfg.groupPlayerIconPosY.get() == 4) { cfg.groupPlayerIconPosX.set(tcInt(TC_VOZ[0])).save(); cfg.groupPlayerIconPosY.set(tcInt(TC_VOZ[1])).save() }
      feito.voz_cabecas = true; mudou = true
    }
  }
  if (!feito.voz_cabecas_2 && Platform.isLoaded('voicechat')) {   // na altura antiga (60) elas batiam no quadro do bloco (Jade): descem; quem mudou por conta própria fica como está
    var c2 = Java.loadClass('de.maxhenkel.voicechat.VoicechatClient').CLIENT_CONFIG
    if (c2) {
      if (c2.groupPlayerIconPosX.get() == -4 && c2.groupPlayerIconPosY.get() == 60) c2.groupPlayerIconPosY.set(tcInt(TC_VOZ[1])).save()
      feito.voz_cabecas_2 = true; mudou = true
    }
  }
  if (!feito.voz_icone && Platform.isLoaded('voicechat')) {   // o microfone aparecia em cima da carteira (canto de baixo, à esquerda): sobe para entre ela e o chat
    var cv = Java.loadClass('de.maxhenkel.voicechat.VoicechatClient').CLIENT_CONFIG
    if (cv) {
      if (cv.hudIconPosX.get() == 16 && cv.hudIconPosY.get() == -16) { cv.hudIconPosX.set(tcInt('5')).save(); cv.hudIconPosY.set(tcInt('-23')).save() }
      feito.voz_icone = true; mudou = true
    }
  }
  if (!mudou) return
  Java.loadClass('net.minecraft.client.KeyMapping').resetMapping()
  Client.options.save()
  JsonIO.write(TC_ARQ, feito)
  console.info('[Teclas] ajustes do pack aplicados')
}
ClientEvents.tick(function (event) {
  if (TC.fim || !Client.player) return
  TC.fim = true
  try { tcAjustar() } catch (e) { console.error('[Teclas] ' + e) }
})
