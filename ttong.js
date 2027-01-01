var iss = "0";
var soDu = "0";

var REMOTE_BASE = "https://raw.githubusercontent.com/nguyentrihung09041971-debug/decode/main/";
var MOD_CACHE = {};
var MOD_EVALED = {};
var DS_6_FILE = ["chuyenpro51", "filebux1", "filethatim", "filetikca3", "filethe", "fileig"];


try { auto.waitFor(); } catch (e) {}
var store = storages.create("f4f_panel_cfg");
var running = false, minimized = false, worker = null, closing = false;
var currentVal = String(store.get("target", "") || "");
var cols = ["#ffd700", "#00f5d4", "#ff2a85", "#00bbf9", "#fee440", "#9b5de5"];
var cIdx = 0, curHex = cols[0], d = 2;
try { d = context.getResources().getDisplayMetrics().density; } catch (e) {}

var xml = '<frame w="224dp" h="auto" padding="4dp">' +
'<vertical id="root" w="match_parent" h="auto" bg="#111118" padding="10dp">' +
'<horizontal id="dragBar" gravity="center_vertical" margin="0 0 6dp 0">' +
'<text id="dot" text="\u25CF" textColor="#ffd700" textSize="12sp" margin="0 6dp 0 1dp"/>' +
'<text id="titleText" text="TOOL BUXM" textColor="#f8fafc" textSize="11sp" textStyle="bold" layout_weight="1"/>' +
'<text id="btnMin" text="\u2014" gravity="center" textColor="#cbd5e1" textSize="10sp" textStyle="bold" w="22dp" h="22dp" margin="0 5dp 0 0"/>' +
'<text id="btnClose" text="\u2715" gravity="center" textColor="#fb7185" textSize="10sp" textStyle="bold" w="22dp" h="22dp"/>' +
'</horizontal>' +
'<vertical id="body">' +
'<vertical id="infoCard" bg="#161622" padding="8dp 9dp" margin="0 0 7dp 0">' +
'<horizontal gravity="center_vertical" margin="0 0 4dp 0">' +
'<text id="accText" text="ạc : mặc định" textColor="#f1f5f9" textSize="10sp" textStyle="bold" layout_weight="1" maxLines="1" ellipsize="end"/>' +
'<text id="countText" text="0" gravity="center" textColor="#00f5d4" textSize="10sp" textStyle="bold" minWidth="26dp" maxWidth="84dp" maxLines="1" ellipsize="end" padding="7dp 2dp 7dp 2dp"/>' +
'</horizontal>' +
'<text id="jobIdText" text="id job : mặc định" textColor="#94a3b8" textSize="10sp" margin="0 0 2dp 0" maxLines="1" ellipsize="end"/>' +
'<text id="jobStatusText" text="Trạng thái job : 0|0|0" textColor="#cbd5e1" textSize="10sp" margin="0 0 2dp 0" maxLines="1" ellipsize="end"/>' +
'<text id="timeText" text="Time : mặc định" textColor="#94a3b8" textSize="10sp" maxLines="1" ellipsize="end"/>' +
'</vertical>' +
'<text id="targetInput" text="Nhập giá trị..." textColor="#64748b" bg="#161622" padding="8dp 10dp" margin="0 0 8dp 0" textSize="10sp" singleLine="true" ellipsize="end"/>' +
'<horizontal w="match_parent" gravity="center_vertical">' +
'<text id="btnStart" text="CHẠY" gravity="center" textColor="#090d16" textSize="10sp" textStyle="bold" w="0dp" h="32dp" layout_weight="1" layout_marginRight="6dp"/>' +
'<text id="btnStop" text="DỪNG" gravity="center" textColor="#f1f5f9" textSize="10sp" textStyle="bold" w="0dp" h="32dp" layout_weight="1" layout_marginLeft="6dp"/>' +
'</horizontal>' +
'</vertical>' +
'</vertical>' +
'</frame>';

var win = floaty.rawWindow(xml);
win.setPosition(32, 150);
win.setTouchable(true);

function pCol(h) {
if (typeof h === "number") return h;
try { return colors.parseColor(String(h)); } catch (e) {}
try { return android.graphics.Color.parseColor(String(h)); } catch (e) {}
return -1;
}

function shape(bg, r, sw, sc) {
var gd = new android.graphics.drawable.GradientDrawable();
gd.setColor(pCol(bg));
gd.setCornerRadius(r);
if (sw > 0 && sc) gd.setStroke(sw, pCol(sc));
return gd;
}

function setBorder(hex, bright) {
if (closing) return;
curHex = hex;
var c = pCol(hex);
try {
win.root.setBackgroundDrawable(shape(bright ? "#161622" : "#111118", Math.round((minimized ? 24 : 18) * d), Math.max(2, Math.round((bright ? 3 : 2) * d)), hex));
win.dot.setTextColor(c);
win.titleText.setTextColor(bright ? c : pCol("#f8fafc"));
} catch (e) {}
}

function setBtns(isRun) {
var r = Math.round(11 * d), s = Math.max(1, Math.round(d));
win.btnStart.setBackgroundDrawable(isRun ? shape("#12292e", r, s, "#00f5d4") : shape("#00f5d4", r, 0, null));
win.btnStart.setTextColor(pCol(isRun ? "#00f5d4" : "#090d16"));
win.btnStop.setBackgroundDrawable(isRun ? shape("#ef4444", r, 0, null) : shape("#222230", r, s, "#38384a"));
win.btnStop.setTextColor(pCol(isRun ? "#ffffff" : "#e2e8f0"));
}

function renderInp() {
ui.run(function() {
win.targetInput.setText(currentVal || "Nhập giá trị...");
win.targetInput.setTextColor(pCol(currentVal ? "#f8fafc" : "#64748b"));
});
}

function finishRun() {
running = false;
ui.run(function() {
if (closing) return;
win.dot.setAlpha(1.0);
win.accText.setTextColor(pCol("#facc15"));
setBtns(false);
});
}

function closePanelNow() {
closing = true;
running = false;
try { win.close(); } catch (e) {}
threads.shutDownAll();
setTimeout(function() { try { exit(); } catch (e) {} }, 120);
}

function hasSavedPro5(fbIdx) {
var idx = Number(fbIdx);
if (isNaN(idx) || idx < 0) return false;
var raw = storages.create("LUU_COOKIE").get("records", []);
if (typeof raw === "string") {
try { raw = JSON.parse(raw); } catch (e) { raw = []; }
}
if (!Array.isArray(raw) || idx >= raw.length) return false;
var rec = raw[idx];
return Boolean(rec && Array.isArray(rec.pro5_list) && rec.pro5_list.length > 0);
}

ui.run(function() {
setBorder(curHex, true);
win.infoCard.setBackgroundDrawable(shape("#161622", Math.round(12 * d), Math.max(1, Math.round(d)), "#262636"));
win.countText.setBackgroundDrawable(shape("#13262d", Math.round(9 * d), Math.max(1, Math.round(d)), "#00f5d4"));
win.targetInput.setBackgroundDrawable(shape("#161622", Math.round(12 * d), Math.max(1, Math.round(d)), "#2d2d40"));
win.btnMin.setBackgroundDrawable(shape("#1d1d2b", Math.round(8 * d), 0, null));
win.btnClose.setBackgroundDrawable(shape("#29161e", Math.round(8 * d), 0, null));
setBtns(false);
renderInp();
});

threads.start(function() {
var on = true, tk = 0;
while (!closing) {
try {
on = !on;
var h = cols[cIdx];
ui.run(function() {
if (closing) return;
win.dot.setAlpha(on ? 1.0 : 0.25);
if (tk % 2 === 0) setBorder(h, on); else win.dot.setTextColor(pCol(h));
});
if (++tk % 2 === 0) cIdx = (cIdx + 1) % cols.length;
sleep(running ? 95 : 140);
} catch (e) { break; }
}
});

var sx = 0, sy = 0, wx = 0, wy = 0, drag = false;
win.dragBar.setOnTouchListener(function(v, e) {
if (e.getAction() == e.ACTION_DOWN) { sx = e.getRawX(); sy = e.getRawY(); wx = win.getX(); wy = win.getY(); drag = false; return true; }
if (e.getAction() == e.ACTION_MOVE) {
var dx = e.getRawX() - sx, dy = e.getRawY() - sy;
if (Math.abs(dx) > 4 || Math.abs(dy) > 4) drag = true;
if (drag) win.setPosition(Math.round(wx + dx), Math.round(wy + dy));
return true;
}
return false;
});

win.targetInput.click(function() {
threads.start(function() {
var inp = dialogs.rawInput("Nhập giá trị", currentVal);
if (inp !== null && inp !== undefined) { currentVal = String(inp).trim(); store.put("target", currentVal); renderInp(); }
});
});

win.btnMin.click(function() {
minimized = !minimized;
ui.run(function() {
win.body.setVisibility(minimized ? android.view.View.GONE : android.view.View.VISIBLE);
win.btnMin.setText(minimized ? "+" : "\u2014");
win.root.getLayoutParams().width = Math.round((minimized ? 138 : 224) * d);
win.root.requestLayout();
setBorder(curHex, true);
});
});

win.btnClose.click(function() {
if (worker && worker.isAlive()) { try { worker.interrupt(); } catch (e) {} }
closePanelNow();
});

win.btnStart.click(function() {
if (running) return;
running = true; store.put("target", currentVal);
ui.run(function() {
win.accText.setText("ạc : " + (currentVal || "mặc định"));
win.accText.setTextColor(pCol("#00f5d4"));
setBtns(true);
});





worker = threads.start(function() {
/////////////// lần đầu chạy 
/////// cho nó check xem trong thư mục bumoi
////// có đủ ba files này trưa 
//// nếu có rồi không cần tai,
//// cái nào thiếu mới tai 
/// chuyenpro51,filebux1,filecommen
    
MOD_CACHE = {};
MOD_EVALED = {};
for (var i = 0; i < DS_6_FILE.length; i++) {
var ten = DS_6_FILE[i];
if (!goitong(ten)) { finishRun(); return; }
}




    
    
    
    
 ////////
//// viết CODE ở đây
var ste = storages.create("LUU_COOKIE");
var tac = storages.create("LUU_TAM");


var rawFb = tac.get("selected_fb_index", "");
var rawNv = tac.get("selected_task_index", "");
var rawYt = tac.get("selected_yt_index", "");
var Mangchon = (rawFb === undefined || rawFb === null || rawFb === "" || isNaN(Number(rawFb))) ? "" : Number(rawFb);
var Mangnv = (rawNv === undefined || rawNv === null || rawNv === "" || isNaN(Number(rawNv))) ? "" : Number(rawNv);
var Mangyt = (rawYt === undefined || rawYt === null || rawYt === "" || isNaN(Number(rawYt))) ? "" : Number(rawYt);




if (Mangnv == 2) {tennv = "nhiệm vụ ngẫu nhiên";}
if (Mangnv == 0) {tennv = "Job Facebook";}
if (Mangnv == 1) {tennv = "Job Tiktok";}
if (Mangnv == 3) {tennv = "Tìm website và lấy mã";}



while (true) {

goifiledechay("chuyenpro51");
var index = 0;
var tongc = tungpro5 (Mangchon, index);
if (tongc == "KHONG_CO_TK_CHIN") {
var ppa = 15;
h1(tenro5, ppa, index);return;}





//////// vòng lặp lấy pro5 
var index = -1;



while(true) {index++;
goifiledechay("chuyenpro51");
var tong5 = tungpro5 (Mangchon, index);
if (tong5 == "DA_HET_PRO5") {break;}
var tentk = tong5.tkchin;
var tenro5 = tong5.ten5;
var idpro5 = tong5.id5;

var ppa = 1;
h1(tenro5, ppa, index);
var ppa = 2;
h1(tenro5, ppa, index);
motrangchu();timmenu();
ratenro5();

var TIMPRO5 = timvabampro5(tenro5);
if (TIMPRO5 == "PRO5_KHONG_CO") {
var ppa = 3;
h1(tenro5, ppa, index);
back();sleep(1000);back();sleep(3000);
continue;}
var ppa = 4;
h1(tenro5, ppa, index);
var ppa = 5;
h1(tenro5, ppa, index);dongam();
///////////// xông phần LOGIN pro5 fb



//////////// goi file buxm 
goifiledechay("filebux1");
sleep(1000);
buxm();

bamvaokiemtienvataikhoan();laySoDu();
bamvaodoitaikhoandangdung(); 
 
var traketqua = goidupds(tenro5);
if (traketqua == "KHONG_CO_RO5") {
var ppa = 6;
h1(tenro5, ppa, index);
goifiledechay("chuyenpro51");
continue;}
////FB đã thêm vào buxm
var ppa = 7;
h1(tenro5, ppa, index);


///////lan đầu
var ipd = 0;
var landau = 0;
while (true) {landau++;
if (landau == 1) {
var bamnhiemvu = nhiemvutong(tennv);
} else {
bamvaokiemtienvataikhoan();laySoDu();
var bamnhiemvu = nhiemvutong(tennv);  
}



var ddd = 0;
while(true) {ddd++;
if (ddd > 13) {break;}
luottt();
}







////// làm hết nv
while(true) {
var HHV = hetnv();

if (HHV == "HET_NHIEM_VU") {
ui.run(function() { win.jobIdText.setText("hết nhiệm vụ"); });
break;
}
if (!HHV) {log("bắt loi");break};
if (HHV != "Thả tim video Tiktok" && HHV != "Follow Tiktok" && HHV != "Comment video tiktok" && HHV != "Like Facebook" && HHV != "Comment bài viết Facebook" && HHV != "Comment bài viết Threads" && HHV != "Thả tim bài viết Threads" && HHV != "Theo dõi kênh Instagram" && HHV != "Thả tim bài viết Instagram" && HHV != "Theo dõi kênh Threads") {
ui.run(function() {
win.jobIdText.setText("job" + HHV);}); 
ui.run(function() {
win.jobStatusText.setText("job này bỏ");}); 
bamvaobojob();
continue;
} 


kkkp(HHV);




///////////////////////////////////// 
bamvaochulam();
var baodu = bamvaodsl();
if (baodu == "DSL_ROI") {continue;}





if (HHV == "Comment bài viết Facebook") {
    
bamvaosaochep();
luucomment();
var binhluan = storages.create("bumx_link").get("comment", "");
if (!binhluan) {
xoacomment();
continue;
} 
var kqc = checkComment(binhluan);
if (!kqc.ok) {
ui.run(function() {
win.jobStatusText.setText("comen vi phạm bỏ qua");});

bvnvp();
xoacomment();
continue;
}  
bamvaomobaiviet();
goifiledechay("filethatim");
var TONGGOI = tonggoi(binhluan);
log(TONGGOI);
if (TONGGOI == "TONG_LOI") {
goifiledechay("filebux1");
ui.run(function() {
win.jobStatusText.setText("LÀM THẤT BẠI");});
bamvaobaoloi();
continue;}  
sleep(1000);
goifiledechay("filebux1");
ui.run(function() {
win.jobIdText.setText("reset lại job");}); 
ui.run(function() {
win.jobStatusText.setText("nhận thành công");});
bvcx();
xoacomment();
} ////// HHV COMMEN


else if (HHV == "Like Facebook") {

var loaixx = lay_cx();
var loaicx = loaixx[1]; 
ui.run(function() {
win.jobIdText.setText("job" + loaicx);}); 
bamvaomobaiviet();
goifiledechay("filethatim");
var TIMTHA = THATIM(loaicx);  
if (TIMTHA == "BAO_TONG") {
goifiledechay("filebux1");
ui.run(function() {
win.jobIdText.setText("reset lại job");}); 
ui.run(function() {
win.jobStatusText.setText("làm thất bại");});
bamvaobaoloi();
continue;}   
sleep(1000);
goifiledechay("filebux1");
ui.run(function() {
win.jobIdText.setText("reset lại job");}); 
ui.run(function() {
win.jobStatusText.setText("nhận thành công");});
bvcx(); 
} //// HHV



else if (HHV == "Thả tim video Tiktok") {  

bamvaomobaiviet(); 
goifiledechay("filetikca3");
var NVTIM = nvthatim();
if (NVTIM == "LOI_TIK") {
goifiledechay("filebux1");
ui.run(function() {
win.jobIdText.setText("reset lại job");}); 
ui.run(function() {
win.jobStatusText.setText("làm thất bại");});
baoloitik(); 
continue;}
sleep(1000);
goifiledechay("filebux1");
ui.run(function() {
win.jobIdText.setText("reset lại job");}); 
ui.run(function() {
win.jobStatusText.setText("nhận thành công");});
bvcx();
    
} //// hhv



else if (HHV == "Follow Tiktok") {
 
bamvaomobaiviet(); 
goifiledechay("filetikca3");
var NVFOLO = nvfolo();
if (NVFOLO == "LOI_LO") {
goifiledechay("filebux1");
ui.run(function() {
win.jobIdText.setText("reset lại job");}); 
ui.run(function() {
win.jobStatusText.setText("làm thất bại");});
baoloitik();
continue;}
sleep(1000);
goifiledechay("filebux1");
bvcx();
    
} //// hhv



if (HHV == "Comment video tiktok") {
 
bamvaosaochep();
luucomment();
var binhluan = storages.create("bumx_link").get("comment", "");
if (!binhluan) {
bamvaobaoloi();
xoacomment();
continue;
} 
var kqc = checkComment(binhluan);
if (!kqc.ok) {
ui.run(function() {
win.jobIdText.setText("reset lại job");}); 
ui.run(function() {
win.jobStatusText.setText("cmt dễ bị khóa tk bỏ qua");});
bcndvp();
xoacomment();
continue;
}  
bamvaomobaiviet();
goifiledechay("filetikca3");
var NVCOM = nvmentik(binhluan);
if (NVCOM == "LOI_COM") { 
goifiledechay("filebux1");
ui.run(function() {
win.jobIdText.setText("reset lại job");}); 
ui.run(function() {
win.jobStatusText.setText("làm thất bại");});
bamvaobaoloi(); 
continue;}
sleep(1000);
goifiledechay("filebux1");
ui.run(function() {
win.jobIdText.setText("reset lại job");}); 
ui.run(function() {
win.jobStatusText.setText("nhận thành công");});
bvcx();
xoacomment();
} //// hhv



//////// của ig
else if (HHV == "Thả tim bài viết Instagram") {
bamvaottig();goifiledechay("fileig");
loaiig = 1;
var TTIG = igtong(loaiig);
if (TTIG == "LOI_IG") {
goifiledechay("filebux1");  
ui.run(function() {
win.jobIdText.setText("reset lại job");}); 
ui.run(function() {
win.jobStatusText.setText("làm thất bại");});
baoloitik(); 
continue;}
goifiledechay("filebux1");  
ui.run(function() {
win.jobIdText.setText("reset lại job");}); 
ui.run(function() {
win.jobStatusText.setText("nhận thành công");});
bvcx();   
} //// HHV

else if (HHV == "Theo dõi kênh Instagram") {
bamvaotdig();goifiledechay("fileig");
loaiig = 3;
var TTIG = igtong(loaiig);
if (TTIG == "LOI_IG") {
goifiledechay("filebux1");  
ui.run(function() {
win.jobIdText.setText("reset lại job");}); 
ui.run(function() {
win.jobStatusText.setText("làm thất bại");});
baoloitik(); 
continue;}
goifiledechay("filebux1"); 
 ui.run(function() {
win.jobIdText.setText("reset lại job");}); 
ui.run(function() {
win.jobStatusText.setText("nhận thành công");}); 
bvcx();   
} //// HHV












////////// của the 
else if (HHV == "Comment bài viết Threads") { 
bamvaosaochep();
luucomment();
var binhluan = storages.create("bumx_link").get("comment", "");
if (!binhluan) {
baoloitik();
xoacomment();
continue;
} 
var kqc = checkComment(binhluan);
if (!kqc.ok) {
ui.run(function() {
win.jobIdText.setText("reset lại job");}); 
ui.run(function() {
win.jobStatusText.setText("cmt dễ bị khóa bỏ qua");});
bamvaobaoloi();
xoacomment();
continue;
}  
bamvaomobaiviet();
goifiledechay("filethe");
var NVCOMTHE = nvcomthe(binhluan);
if (NVCOMTHE == "LOI_THE") { 
goifiledechay("filebux1");
ui.run(function() {
win.jobIdText.setText("reset lại job");}); 
ui.run(function() {
win.jobStatusText.setText("làm thất bại");});
bamvaobaoloi(); 
continue;}
sleep(1000);
goifiledechay("filebux1");
ui.run(function() {
win.jobIdText.setText("reset lại job");}); 
ui.run(function() {
win.jobStatusText.setText("nhận thành công");});
bvcx();
xoacomment();
} //// hhv


/////////// tim the 
else if (HHV == "Thả tim bài viết Threads") {
bamvaottthe();goifiledechay("filethe");
var TTIG = nvthichthe();
if (TTIG == "LOI_THE") {
goifiledechay("filebux1");  
ui.run(function() {
win.jobIdText.setText("reset lại job");}); 
ui.run(function() {
win.jobStatusText.setText("làm thất bại");});
baoloitik(); 
continue;}
goifiledechay("filebux1");  
  ui.run(function() {
win.jobIdText.setText("reset lại job");}); 
ui.run(function() {
win.jobStatusText.setText("nhận thành công");});
bvcx();   
} //// HHV



////////// Theo dõi the 
else if (HHV == "Theo dõi kênh Threads") {
bamvaottthe();goifiledechay("filethe");
var TDT = nvtheodoithe();
if (TDT == "LOI_THE") {
goifiledechay("filebux1"); 
 ui.run(function() {
win.jobIdText.setText("reset lại job");}); 
ui.run(function() {
win.jobStatusText.setText("làm thất bại");});
baoloitik(); 
continue;}
goifiledechay("filebux1");  
  ui.run(function() {
win.jobIdText.setText("reset lại job");}); 
ui.run(function() {
win.jobStatusText.setText("nhận thành công");});
bvcx();   
} //// HHV




ipd++;
ui.run(function() { win.jobStatusText.setText("đã làm: " + ipd + "/" + currentVal); });
dongam();
 


continue;} /// làm hết nv



if (ipd >= currentVal) {
    

ui.run(function() { win.jobStatusText.setText("đang đổi Facebook khác"); });

break;}

continue;

} //// lan dau





continue;
} //// vòng lặp index 

} /// vòng lặp chạy lại từ đầu tk



});////// theard
});









win.btnStop.click(function() {
running = false;
if (worker && worker.isAlive()) { try { worker.interrupt(); } catch (e) {} }
finishRun();
});

setInterval(function() {}, 1000);

function dongam() {
java.lang.System.gc();
}










function laySoDu() {
    var node = textContains("Số dư").findOne(1000) || descContains("Số dư").findOne(1000);
    if (!node) return null;

    var raw = String(node.text() || node.desc() || "");
    var so = (raw.split("\n")[1] || "").trim();

    if (!/^\d[\d.,]*$/.test(so)) {
        var b = node.bounds(), best = 99999;
        so = null;
        textMatches(/^\d[\d.,]*$/).find().forEach(function (n) {
            var nb = n.bounds(), d = nb.centerY() - b.centerY();
            if (d > 0 && d < best && Math.abs(nb.centerX() - b.centerX()) < 100) {
                best = d;
                so = String(n.text() || "").trim();
            }
        });
    }

    if (so) {
        soDu = so;
        ui.run(function () { if (!closing) win.countText.setText(soDu); });
    }
    return so;
}





function velaiapp() {
    sleep(1000);
    app.launchPackage("com.mobile.bumx");
    sleep(1000);
}





function h1(tenro5, ppa, index) {
if (ppa == 1) {
ui.run(function() {
win.accText.setText("FB: " + tenro5 + " " + index);}); 

}
  
if (ppa == 2) {
ui.run(function() {
win.jobStatusText.setText("đang login" );}); 
}
  
    
if (ppa == 3) {
ui.run(function() {
win.jobStatusText.setText("login thất bại" );}); 
}

if (ppa == 4) {
ui.run(function() {
win.jobStatusText.setText("login thành công" );}); 
}

if (ppa == 5) {
ui.run(function() {
win.jobStatusText.setText("check xem đã thêm vào buxm trưa" );}); 
}


if (ppa == 6) {
ui.run(function() {
win.jobStatusText.setText("fb này trưa thêm vào buxm" );}); 
}

if (ppa == 7) {
ui.run(function() {
win.jobStatusText.setText("FB này nhận được nhiệm vụ" );}); 
}



if (ppa == 15) {
ui.run(function() {
win.jobStatusText.setText("FB TRƯA ĐƯỢC CHỌN" );}); 
}

   
}


function kkkp(HHV) {
  
ui.run(function() {
win.jobIdText.setText("job" + HHV);}); 
ui.run(function() {
win.jobStatusText.setText("bắt đầu làm");});
    
}


////////// file dan lại nằm ở đây
function goitong(bien1) {
var name = String(bien1 || "").trim().replace(/\.js$/i, "");
if (!name) return false;
if (MOD_CACHE[name]) return true;
var res = http.get(REMOTE_BASE + name + ".js", { timeout: 15000 });
if (!res || res.statusCode !== 200) {
toastLog("THIEU_FILE_REMOTE: " + name);
return false;
}
var code = String(res.body.string() || "").replace(/^\uFEFF/, "");
if (!code.trim()) return false;
MOD_CACHE[name] = code;
return true;
}

function goifiledechay(tenfile) {
var name = String(tenfile || "").trim().replace(/\.js$/i, "");
if (!name) return false;
if (!MOD_CACHE[name] && !goitong(name)) return false;
if (MOD_EVALED[name]) return true;
eval.call(null, MOD_CACHE[name]);
MOD_EVALED[name] = true;
return true;
}





