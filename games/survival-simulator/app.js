var S = {energy:70, money:60, boss:50};
var idx = 0, lastDelta = {};
var SCENES = [
 {date:"12月1日 · 周二 9:00", title:"老板群发：12月冲刺会，9点半开", text:"你刚到工位，咖啡还没泡。群里已经刷了 20 条“收到”。",
  opts:[
   {t:"提前 10 分钟到会议室，顺手把 PPT 投好", s:"卷王式开局", d:{boss:10, energy:-5}, f:"老板进门愣了一下：“今天这么早？”你假装淡定，其实心跳 120。"},
   {t:"卡点进，假装刚在接客户电话", s:"演技派", d:{boss:-5, energy:5}, f:"你捏着手机进来，没人拆穿你。但老板多看了你一眼，那一眼有点东西。"},
   {t:"回一句“收到”，继续泡咖啡", s:"淡定也是一种态度", d:{energy:5, boss:-10}, f:"咖啡是热的，心也是定的。就是开会时老板点名让你先发言，你差点把咖啡洒了。"}]},
 {date:"12月6日 · 周日 21:00", title:"周日晚 9 点，老板发来“在吗”", text:"你正瘫在沙发上刷视频，手机一震，两个字，没有标点。",
  opts:[
   {t:"秒回“在”，然后等下文", s:"条件反射", d:{boss:8, energy:-8}, f:"你回得比外卖还快。老板发来一个 3 页的修改意见，你的周三晚上没了。"},
   {t:"装没看见，明天早上 8 点回“昨晚睡了”", s:"边界感拉满", d:{energy:8, boss:-8}, f:"你睡了个好觉。早上老板没说什么，但你的名字出现在了“待观察”名单的边缘。"},
   {t:"回“在，老板您说”，顺手发个表情包缓和气氛", s:"高情商营业", d:{boss:5, energy:-3}, f:"表情包立功了，老板回了个“哈哈”。修改意见还是来了，但语气软了三分。"}]},
 {date:"12月8日 · 周二 14:00", title:"年终述职 PPT，还有 48 小时", text:"去年的 PPT 翻出来，数据还是去年的。你面前有两条路。",
  opts:[
   {t:"熬两个通宵重做，数据全部更新", s:"拼命三郎", d:{boss:12, energy:-15, money:-5}, f:"PPT 亮得发光，你也快发光了——是黑眼圈在反光。老板看完说了句“不错”。"},
   {t:"改改标题和日期，重点润色第一页", s:"效率优先", d:{energy:5, boss:-5}, f:"第一页确实很能打。第二页开始，老板的眼神逐渐失去高光。"},
   {t:"找 AI 帮忙搭框架，你只负责填真实业绩", s:"工具人，字面意思", d:{boss:5, energy:0, money:0}, f:"框架一小时搭好，数据全是你自己的。述职那天，你讲得比 PPT 还顺。"}]},
 {date:"12月12日 · 周六 18:00", title:"双十二，你的购物车在召唤你", text:"满减券今晚过期。工资还没发，年终奖还是小道消息。",
  opts:[
   {t:"清空购物车，先爽了再说", s:"及时行乐", d:{money:-15, energy:10}, f:"快递陆续到了，拆箱的快乐持续了 3 天。钱包的快乐持续了 0 天。"},
   {t:"只留必需品，其他的全部移出购物车", s:"延迟满足", d:{money:8, energy:-3}, f:"你删掉了 17 件“想要”，留下了 2 件“需要”。删完那一刻，居然有点爽。"},
   {t:"打开时薪计算器：这件 = 我几小时的命？", s:"理性消费", d:{money:5, energy:0}, f:"算完你默默关掉了页面。那件外套 = 你 11 个小时的命。你决定让它再等等。"}]},
 {date:"12月16日 · 周三 11:00", title:"电梯里撞见老板，他问年终总结写完没", text:"电梯只有你们两个人，空气突然安静。门要 20 秒才开。",
  opts:[
   {t:"“写完了老板，核心亮点有三点…”脱口而出", s:"随时待命", d:{boss:10, energy:-5}, f:"你居然真的背出来了。老板点点头，电梯门开的那一刻，你感觉自己升职了 0.5 级。"},
   {t:"“正在收尾，今晚发您”——其实还没动笔", s:"先稳住再说", d:{boss:0, energy:-5}, f:"电梯门开了，你一路小跑回工位。今晚注定是个加班夜，但至少你争取到了时间。"},
   {t:"笑着说“老板您这身挺精神”，转移话题", s:"话题转移大师", d:{boss:5, energy:0}, f:"老板低头看了看自己的衣服，笑了。总结的事，他居然忘了问第二遍。"}]},
 {date:"12月19日 · 周六 17:30", title:"请年假被卡：年底人手紧，再等等", text:"你攒了 5 天年假，想跨年出去透口气。审批人只回了四个字。",
  opts:[
   {t:"“好的，我再等等”，然后默默改签机票", s:"隐忍", d:{energy:-8, boss:5}, f:"机票改签费 200 块，你的心在滴血。但你把这笔账记在了心里的小本本上。"},
   {t:"直接去找审批人，当面聊出一个折中方案", s:"正面沟通", d:{boss:5, energy:-5, money:0}, f:"聊了 10 分钟，批了 2 天假。虽然不是 5 天，但跨年那天你自由了。"},
   {t:"算了，不请了，年假折成加班费也行", s:"向钱看", d:{money:10, energy:-10}, f:"钱是到账了。但跨年夜你在工位上，看着窗外的烟花，开始怀疑人生。"}]},
 {date:"12月24日 · 周四 20:00", title:"年会抽奖前夜，同事在群里晒锦鲤", text:"一等奖是最新款手机。你的中奖运，约等于零。",
  opts:[
   {t:"转发 3 条锦鲤，虔诚许愿", s:"玄学选手", d:{energy:5, money:0}, f:"你转发的锦鲤比谁都多。年会那天，你中了个三等奖——保温杯。你居然有点开心。"},
   {t:"“重在参与”，提前离场去吃宵夜", s:"佛系", d:{energy:8, money:-5}, f:"宵夜很好吃。年会大奖被隔壁组拿走了，你在朋友圈点了个赞，心里毫无波澜。"},
   {t:"主动报名当晚会主持人，刷脸", s:"存在感投资", d:{boss:10, energy:-10}, f:"你主持得全场爆笑，老板在台下鼓掌最响。抽奖你没中，但全公司都记住了你的名字。"}]},
 {date:"12月29日 · 周二 10:00", title:"年终奖小道消息满天飞", text:"有人说 0.5 个月，有人说 3 个月，还有人说“今年没有”。HR 的朋友圈发了个意味深长的微笑表情。",
  opts:[
   {t:"加入小道消息群，逐条分析可信度", s:"情报分析员", d:{energy:-5, money:0}, f:"你分析了一上午，得出结论：没有一个消息源靠谱。但你已经停不下来了。"},
   {t:"不听不看，埋头把手头的事做完", s:"定力", d:{energy:5, boss:5}, f:"你居然真的做完了。HR 路过你工位，多看了你一眼，意味深长地笑了——这次是善意的。"},
   {t:"直接问老板：“今年年终奖，大概什么水平？”", s:"直球选手", d:{boss:-5, money:0}, f:"老板愣了两秒，笑着说“好好干，不会亏待你”。这句话的信息量，约等于零。"}]},
 {date:"12月31日 · 周四 23:00", title:"跨年夜，PPT 还在改最后一版", text:"窗外已经开始倒数。你面前是第 17 版 PPT，和一杯冷掉的咖啡。",
  opts:[
   {t:"改完再走，2026 年的事 2026 年了结", s:"有始有终", d:{boss:10, energy:-12}, f:"23:58，你点了保存。窗外烟花正好升起，你对着屏幕说了句：明年见。"},
   {t:"保存，关机，跑去楼下看烟花", s:"生活大于工作", d:{energy:12, boss:-5}, f:"你赶上了最后一分钟的烟花。PPT 明天再改吧——新年的第一件事，就是改 PPT。"},
   {t:"把 PPT 发给老板，附一句“新年快乐，明年继续冲”", s:"收尾营业", d:{boss:8, energy:-5}, f:"老板秒回“新年快乐，辛苦了”。你看着这行字，突然觉得这个 12 月，也没那么难熬。"}]}
];
var ENDINGS = [
 {key:"burnout", emoji:"🕯️", name:"电量耗尽型", cond:function(){return S.energy<=25},
  desc:"你熬过了 12 月，代价是电量见底。这个月你不是在开会，就是在去开会的路上；不是在改 PPT，就是在等老板回“在吗”。你的身体已经发了好几次警告，只是你都点了“稍后提醒”。新年第一件事：先把觉补回来，再谈别的。"},
 {key:"bossfav", emoji:"🌟", name:"老板心头好", cond:function(){return S.boss>=75},
  desc:"这个 12 月，老板每次开会都先看你一眼——是欣赏的那种。你提前到、秒回消息、述职亮眼，年会还上台主持。全公司都知道你是谁。代价是：你的精力条一直在黄线附近徘徊。明年，记得把一部分好感，留给自己。"},
 {key:"rich", emoji:"💰", name:"年终奖自由人", cond:function(){return S.money>=75},
  desc:"双十二你忍住了，年假折了现，小道消息你没上头。12 月结束，你的钱包是全组最体面的一个。别人靠运气等年终奖，你靠定力攒下了自己的“年终奖”。明年可以理直气壮地挑一次：为钱留下，还是为开心走？"},
 {key:"sneaky", emoji:"🦊", name:"摸鱼大师", cond:function(){return S.energy>=75 && S.boss>=55},
  desc:"你居然用最少的电量熬完了最卷的一个月。卡点进、转移话题、AI 搭框架——每一招都踩在及格线上，又都没翻车。同事以为你很拼，只有你知道：你只是很会分配精力。这份“会省力”的本事，比加班值钱。"},
 {key:"quiet", emoji:"🧘", name:"隐忍型打工人", cond:function(){return S.boss>=55},
  desc:"你没吵过一次，没抱怨过一句。年假被卡你改签了机票，老板“在吗”你秒回了消息，PPT 改到第 17 版你也没说什么。你不是没脾气，你只是把力气都攒着——攒到一个值得爆发的时候。"},
 {key:"quit", emoji:"🚪", name:"准离职人", cond:function(){return true},
  desc:"这个 12 月你过五关斩六将，但心里那句话越来越响：“明年不能再这样了。”年终奖发不发、老板好不好，都不再是你留下的理由。你熬过来的不只是 12 月，更是一个决定：2027 年，换个活法。"}
];
function clamp(v){return Math.max(0, Math.min(100, v))}
function show(id){["screen-start","screen-game","screen-feedback","screen-end"].forEach(function(s){document.getElementById(s).classList.toggle("hidden", s!==id)})}
function renderStats(){
  [["energy","v-energy","b-energy"],["money","v-money","b-money"],["boss","v-boss","b-boss"]].forEach(function(p){
    document.getElementById(p[1]).textContent = S[p[0]];
    var bar = document.getElementById(p[2]);
    bar.querySelector("i").style.width = S[p[0]] + "%";
    bar.classList.toggle("low", S[p[0]]<=25);
  });
}
function renderScene(){
  var sc = SCENES[idx];
  document.getElementById("step").textContent = idx+1;
  document.getElementById("pct").textContent = Math.round((idx+1)/SCENES.length*100)+"%";
  document.getElementById("scene-date").textContent = sc.date;
  document.getElementById("scene-title").textContent = sc.title;
  document.getElementById("scene-text").textContent = sc.text;
  var box = document.getElementById("options"); box.innerHTML = "";
  sc.opts.forEach(function(o){
    var b = document.createElement("button"); b.className="opt";
    b.innerHTML = "<b>"+o.t+"</b><small>"+o.s+"</small>";
    b.addEventListener("click", function(){ choose(o); });
    box.appendChild(b);
  });
  renderStats(); show("screen-game");
}
function choose(o){
  lastDelta = o.d; var parts=[];
  var names={energy:"⚡精力", money:"💰钱包", boss:"🫡老板好感"};
  Object.keys(o.d).forEach(function(k){
    var v=o.d[k]; S[k]=clamp(S[k]+v);
    parts.push('<span class="'+(v>=0?"up":"down")+'">'+names[k]+(v>=0?" +":" ")+v+"</span>");
  });
  document.getElementById("feedback-text").textContent = o.f;
  document.getElementById("feedback-delta").innerHTML = parts.join("");
  renderStats(); show("screen-feedback");
}
function nextScene(){
  idx++;
  if(idx>=SCENES.length){ showEnding(); } else { renderScene(); }
}
function startGame(){
  S={energy:70, money:60, boss:50}; idx=0; renderScene();
}
function showEnding(){
  var e = ENDINGS.find(function(x){return x.cond()});
  document.getElementById("end-emoji").textContent = e.emoji;
  document.getElementById("end-name").textContent = "我是"+e.name;
  document.getElementById("end-desc").textContent = e.desc;
  document.getElementById("end-stats").textContent = "⚡精力 "+S.energy+" · 💰钱包 "+S.money+" · 🫡老板好感 "+S.boss;
  document.getElementById("share-text").textContent = "我在《打工人，熬过这个12月》里测出「"+e.name+"」！⚡"+S.energy+" 💰"+S.money+" 🫡"+S.boss+"，你敢来挑战吗？";
  renderStats(); show("screen-end");
}
function copyShare(){
  var t = document.getElementById("share-text").textContent;
  if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(t).then(function(){alert("已复制，去发笔记吧！")}, function(){alert(t)}); }
  else { alert(t); }
}

/* 合规版绑定：按钮事件已移入此处（容器禁止行内事件处理器） */
document.getElementById("btn-start").addEventListener("click", startGame);
document.getElementById("btn-next").addEventListener("click", nextScene);
document.getElementById("btn-copy").addEventListener("click", copyShare);
document.getElementById("btn-restart").addEventListener("click", startGame);
