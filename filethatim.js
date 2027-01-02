




function fbbvelai() {
    sleep(1000);
    app.launchPackage("com.mobile.bumx");
    sleep(1000);
}

function fbvelai() {
    sleep(1000);
    app.launchPackage("com.mobile.bumx");
    sleep(1000);
}

function bamchung(nkl) {
    if (!nkl) return false;
    var b = nkl.bounds();
    if (!b) return false;
    var x = b.centerX();
    var y = b.centerY();
    var ok = false;
    if (nkl.clickable()) ok = nkl.click();
    if (!ok) ok = click(x, y);
    if (!ok) {
        press(x, y, 100);
        ok = true;
    }
    sleep(1000);
    return ok;
}



function timbux(loai) {
    var queries = [
        desc(loai).clickable(true),
        text(loai).clickable(true),
        descContains(loai).clickable(true),
        textContains(loai).clickable(true),
        desc(loai),
        text(loai),
        descContains(loai),
        textContains(loai)
    ];
    for (var i = 0; i < queries.length; i++) {
        var node = queries[i].findOne(200);
        if (node) {
            var curr = node;
            var depth = 0;
            while (curr && !curr.clickable() && depth < 4) {
                var p = curr.parent();
                if (!p) break;
                curr = p;
                depth++;
            }
            return (curr && curr.clickable()) ? curr : node;
        }
    }
    return null;
}


function bamtongfb() {
var xml = dupReelsFB();
var chekx = xml.split('desc="')[1].split('"')[0];
if (chekx == "Phẫn nộ") {return "VIDEO"}
if (chekx == "Thích") {return "NOVIDEO";}
return "LOI_NHE";
}

function dupReelsFB() {
    var a = packageName("com.facebook.katana").find();
    var w = device.width;
    var h = device.height;
    var lines = ["<reels_hierarchy>"];

    for (var i = 0; i < a.size(); i++) {
        var n = a.get(i);
        if (!n) continue;

        var b = n.bounds();
        if (!b || b.width() <= 0 || b.height() <= 0) continue;
        if (b.right <= 0 || b.left >= w || b.bottom <= 0 || b.top >= h) continue;

        var txt = String(n.text() || "").replace(/\s+/g, " ").trim();
        var dsc = String(n.desc() || "").replace(/\s+/g, " ").trim();
        var clk = n.clickable() ? true : false;
        if (!txt && !dsc && !clk) continue;

        var cls = String(n.className() || "").split(".").pop();
        lines.push(
            '  <node cls="' + cls +
            '" clk="' + clk +
            '" text="' + txt.replace(/"/g, "&quot;") +
            '" desc="' + dsc.replace(/"/g, "&quot;") +
            '" bounds="[' + b.left + "," + b.top + "][" + b.right + "," + b.bottom + ']" />'
        );
    }

    lines.push("</reels_hierarchy>");
    return lines.join("\n");
}



function xembu() {
    
       
        
        
        var nkl = timbux("Nút Thích. Hãy nhấn đúp");
        if (nkl) {return "TRUA_LAM";}
        
        
        var nkl2 = timbux("Nhấn đúp và giữ để thay đổi cảm xúc");
        if (nkl2) {return "DA_LAM";}
        
               
        return "LINK_NAY_LOI";
        
    
} 





function bamgiu(contim) {
   // dupc();
    var nkl = timbux(contim);
    if (!nkl) return false;

    var b = nkl.bounds();
    if (!b) return false;

    var x = b.centerX();
    var y = b.centerY();
    var w = device.width;
    var h = device.height;

  //  if (x < 0 || y < 0 || x >= w || y >= h) {
  //      log("BOUNDS_INVALID: " + x + "," + y + " | " + contim);
       // return "lời 2";
  //  }

    press(x, y, 1300);
    sleep(1000);
    
    return true;
}



function bamcx(loaicx) {
    var nkl = timbux(loaicx);
    if (!nkl) return "LOI_ROI";
    bamchung(nkl);
    return true;
}



/////// của comment
function bamvaobinhluanduoiten() {
var ii = 0;
while (true) {
var nkl  = timbux("Bình luận dưới tên") || timbux("Viết bình luận");
if (!nkl) {ii++;
if (ii > 4) {return "LINK_NAY_LOI";}
sleep(1000);continue;
}
bamchung(nkl);
break;
}  
}



function danBinhLuan(noiDung) {
    if (!noiDung) return "LINK_NAY_LOI";
    setClip(noiDung);
    sleep(200);

    var oNhap = packageName("com.facebook.katana").className("android.widget.EditText").findOne(1000);
    if (oNhap && oNhap.paste()) return true;

    return paste();
}


function bamvaonutgoi() {
var ii = 0;
while(true) {
var nkl  = timbux("Gửi");
if (!nkl) {ii++;
if (ii > 3) {return "LINK_NAY_LOI";}
sleep(1000);continue;
}
sleep(1000);
bamchung(nkl); 
sleep(1000);
//dupc();
break;
}  
}














function luottu() {
    var x = Math.round(device.width * 0.5);
    swipe(x, Math.round(device.height * 0.62), x, Math.round(device.height * 0.36), 2500);
    sleep(1000);
}



function chekmo() {
var t0 = Date.now();
while (Date.now() - t0 < 8000) {
var pkg = currentPackage();
if (pkg === "com.mobile.bumx" && Date.now() - t0 > 3500) return "LINK_NAY_LOI";
if (pkg === "com.facebook.katana") return true;
if (packageName("com.facebook.katana").findOnce()) return true;
sleep(250);
}
return "LINK_NAY_LOI";
}










function timbuxNhanh(loai) {
var qs = [desc(loai).clickable(true), text(loai).clickable(true), descContains(loai).clickable(true), textContains(loai).clickable(true), desc(loai), text(loai), descContains(loai), textContains(loai)];
for (var i = 0; i < qs.length; i++) {
var node = qs[i].findOnce();
if (!node) continue;
var curr = node;
while (curr && !curr.clickable()) curr = curr.parent();
if (curr && curr.clickable()) return curr;
}
return null;
}



function timnutthatim() {
var ii = 0;
while (true) {
    
var nkl = timbux("Nhần để tham gia buổi phát trực tiếp");
if (nkl) {return "LINK_NAY_LOI";break;}

var nkl = timbux("Đang phát trực tiếp");
if (nkl) {return "LINK_NAY_LOI";break;} 
    
var nkl = timbux("Nút Thích. Hãy nhấn đúp") || timbux("Nhấn đúp và giữ để thay đổi cảm xúc") || timbux("Nhấn đúp vào giữ để thay đổi cảm xúc");
if (nkl) {return;}
var nkl = timbux("Nút Chia sẻ");
if (nkl) {return "LINK_NAY_LOI";break;}

var nkl = timbux("Bạn muốn xem thêm bài viết của bạn bè");
if (nkl) {return "LINK_NAY_LOI";break;}

ii++;
if (ii > 5) {return "LINK_NAY_LOI";break;}
luottu();sleep(200);continue;
}
}


function timnutbinhluan() {
var ii = 0;
while (true) {
var nkl = timbux("Bình luận") || timbux("bình luận");
if (nkl) {bamchung(nkl); return;}
var nkl = timbux("Nút Chia sẻ");
if (nkl) {return "LINK_NAY_LOI";break;}

var nkl = timbux("Bạn muốn xem thêm bài viết của bạn bè");
if (nkl) {return "LINK_NAY_LOI";break;}

ii++;
if (ii > 5) {return "LINK_NAY_LOI";break;}
luottu();sleep(300);continue;
}
}




    
    
    
    
    
    
    
    
 function tonggoi(binhluan) {
var CHEKMO = chekmo();
if (CHEKMO == "LINK_NAY_LOI") { 
fbvelai();return "TONG_LOI";}
var TNBL = timnutbinhluan();
if (TNBL == "LINK_NAY_LOI") { 
fbvelai();return "TONG_LOI";}
var BVBLDT = bamvaobinhluanduoiten();
if (BVBLDT == "LINK_NAY_LOI") { 
fbvelai();return "TONG_LOI";}
var DBL = danBinhLuan(binhluan);
if (DBL == "LINK_NAY_LOI") { 
fbvelai();return "TONG_LOI";}
var GBL = bamvaonutgoi();
if (GBL == "LINK_NAY_LOI") {  
fbvelai();return "TONG_LOI";}
back();sleep(500);back();sleep(500);
fbvelai();
}
  
    
   
   

   
     



function THATIM(loaicx) {
var HEKMO = chekmo();
if (HEKMO == "LINK_NAY_LOI") {fbbvelai(); return "BAO_TONG";}
////
var TIMNUTTHATIM = timnutthatim();
if (TIMNUTTHATIM == "LINK_NAY_LOI") {fbbvelai(); return "BAO_TONG";}
///
var xemnao = xembu();
if (xemnao == "LINK_NAY_LOI") {fbbvelai(); return "BAO_TONG";}
////


if (xemnao == "TRUA_LAM") {
var contim = "Nút Thích. Hãy nhấn đúp";  
bamgiu(contim);
var kiemtra = bamtongfb();
if (kiemtra == "LOI_NHE") {fbbvelai(); return "BAO_TONG";}   
} //// trưa làm 
//////
if (xemnao == "DA_LAM") {
var contim = "Nhấn đúp và giữ để thay đổi cảm xúc";  
bamgiu(contim);
var kiemtra = bamtongfb();
if (kiemtra == "LOI_NHE") {fbbvelai(); return "BAO_TONG";}
if (kiemtra == "NOVIDEO") {fbbvelai(); return "BAO_TONG";}   
} /// đã làm 
//////
var ghi = bamcx(loaicx);
if (ghi == "LOI_ROI") {fbbvelai(); return "BAO_TONG";}
back();sleep(500);fbbvelai();
}  













    
    
    
