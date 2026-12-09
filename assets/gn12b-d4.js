/* GN12B 标签、分类与展开器 */
var GN12B_TAGS=["chinese-modern","renwen","retro","festival","ocean","culture","food","street","neon","snow","craft","wabi-sabi","jieqing","minsu","difang","feiyi","shougongyi","chuantong","ritual","minzu","school","shijing","sports","desert","dance","music","nature","grassland","rural","animal","family","work","ancient-chinese","xiyu","silk-road","hakka","minnan","huizhou","jinshang","shanbei","chuanxi","dianxi","liaojin","xixia","nanzhao","dali","tubo","uyghur","loulan","qiuci","dangxiang","xianbei","xiongnu","nuzhen","qidan","city","modern","sci-fi","tech","northwest","southwest","northeast","jiangnan","plateau","island","border","winter"];
var GN12B_CATS=[["fashion-portrait", "时尚人像"],["product-commercial", "产品商业"],["cinematic-story", "电影感 / 剧情"],["selfie-vlog", "自拍 / Vlog"],["dance", "舞蹈"],["asmr", "ASMR"],["sports", "体育、赛车"],["period-historical", "古风 / 历史"],["documentary-landscape", "纪实 / 风光"]];
var GN12B_ROWS=[];

/* GN12B 渐进展开：行数据分块到达后由主脚本分批展开（展开逻辑与编码端逐字对应） */
var GN12B_LOADER = (function(){
  var expanded = 0, complete = false, chunkIdx = 0, cache = null, pos = 0;
  function ensure(){
    while (cache === null || pos >= cache.length){
      if (chunkIdx >= GN12B_ROWS.length) return false;
      cache = GN12B_ROWS[chunkIdx].split(";");
      chunkIdx++; pos = 0;
    }
    return true;
  }
  function n(s){ return parseInt(s, 36); }
  function expandOne(){
    var j, f = cache[pos].split("|"); pos++;
    var h = f[0].split("."), tz = "";
    for (j = 0; j < h.length; j++){ if (j) tz += "·"; tz += GN12B_TZPARTS[n(h[j])]; }
    var tg = f[2] === "" ? [] : f[2].split(".");
    for (j = 0; j < tg.length; j++) tg[j] = GN12B_TAGS[n(tg[j])];
    var sg = f[3], text = "";
    for (j = 0; j + 3 <= sg.length; j += 3) text += GN12B_FRAGS[n(sg.substr(j, 3))];
    var cat = GN12B_CATS[n(f[1].charAt(0))];
    PROMPTS.push({
      id: "GN" + (18999241 + expanded), tz: tz, te: "", cat: cat[0], catz: cat[1],
      au: "Muse 组合生成", au_url: null, url: null, date: "2026-12-04",
      sec: 10, asp: f[1].charAt(1) === "1" ? "16:9" : "9:16", ref: false, lang: "Chinese",
      text: text, chars: text.length, tags: tg
    });
    expanded++;
  }
  return {
    total: 1000000,
    loaded: function(){ return expanded; },
    done: function(){ return complete && expanded >= 1000000; },
    setComplete: function(){ complete = true; },
    expandBatch: function(limit){
      var end = expanded + limit;
      while (expanded < end && ensure()) expandOne();
      return expanded;
    }
  };
})();
