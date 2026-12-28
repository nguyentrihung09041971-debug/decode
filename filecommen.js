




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




function luotcc(heSo) {
    var k = heSo || 1;
    var x = Math.round(device.width * 0.5);
    var yStart = Math.round(device.height * 0.72);
    var yEnd = Math.round(device.height * (0.72 - 0.42 * k));

    yStart = Math.max(100, Math.min(device.height - 120, yStart));
    yEnd = Math.max(100, Math.min(device.height - 120, yEnd));

    swipe(x, yStart, x, yEnd, 3900);
}




function bamvaobinhluanduoiten() {
var ii = 0;
while (true) {
var nkl  = timbux("Bình luận dưới tên");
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




function timnutbinhluan() {
var ii = 0;
while (true) {   
var nkl = timbux("Bình luận") || timbux("bình luận");
if (nkl) {break;}

var nkl = timbux("Nút Chia sẻ") || timbux("Chia sẻ");
if (nkl) {return "LINK_NAY_LOI";break;}
ii++;
if (ii > 5) {return "LINK_NAY_LOI";break;}
luotcc();sleep(1000);continue;
}   
}


function tonggoi(binhluan) {
var CHEKMO = chekmo();
if (CHEKMO == "LINK_NAY_LOI") {
log("chekmo");  
fbvelai();return "TONG_LOI";}
var TNBL = timnutbinhluan();
if (TNBL == "LINK_NAY_LOI") {
log("TNBL");   
fbvelai();return "TONG_LOI";}
var BVBLDT = bamvaobinhluanduoiten();
if (BVBLDT == "LINK_NAY_LOI") {
log("BVBLDT");   
fbvelai();return "TONG_LOI";}
var DBL = danBinhLuan(binhluan);
if (DBL == "LINK_NAY_LOI") {
log("DBL");   
fbvelai();return "TONG_LOI";}
var GBL = bamvaonutgoi();
if (GBL == "LINK_NAY_LOI") {
log("GBL");   
fbvelai();return "TONG_LOI";}
fbvelai();sleep(2000);

}



