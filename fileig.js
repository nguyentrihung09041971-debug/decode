


function velaiig() {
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





function chekig() {
var t0 = Date.now();
while (Date.now() - t0 < 8000) {
var pkg = currentPackage();
if (pkg === "com.mobile.bumx" && Date.now() - t0 > 3500) return "LINK_NAY_LOI";
if (pkg === "com.instagram.android") return true;
if (packageName("com.instagram.android").findOnce()) return true;
sleep(250);
}
return "LINK_NAY_LOI";
}






function luotig() {
    var x = Math.round(device.width * 0.5);
    swipe(x, Math.round(device.height * 0.62), x, Math.round(device.height * 0.36), 2500);
    sleep(1000);
}



function thichig(loaiig) {
sleep(500);var ii = 0;
while (true) {ii++;sleep(500);


if (loaiig == 1) {
var nkl = timbux("Thích");  
if (nkl) {bamchung(nkl);break;}}

if (loaiig == 2) {
var nkl = timbux("Bình luận");
if (nkl) {bamchung(nkl);break;}}

if (loaiig == 3) {
var nkl = timbux("Theo dõi");
if (nkl) {bamchung(nkl);break;}}

var nkl = timbux("Bài đăng lại");
if (nkl) {return "LINK_NAY_LOI";}
var nkl = timbux("Chia sẻ");
if (nkl) {return "LINK_NAY_LOI";}

if (ii > 3) {return "LINK_NAY_LOI";}
luotig();
continue;}   
}







//////// của ig
function bambl() {  
var nkl = timbux("Tham gia cuộc trò truyện") || timbux("Bình luận cho") || timbux("Bạn nghĩ gì về nội dung này");  
if (nkl) {bamchung(nkl);}
return "LINK_NAY_LOI";
}

function danbinhluan(noiDung) {
    if (!noiDung) return "LINK_NAY_LOI";
    setClip(noiDung);
    sleep(200);
    var oNhap = packageName("com.instagram.android").className("android.widget.EditText").findOne(1000);
    if (oNhap && oNhap.paste()) return true;
    return paste();
}



function bamgoi() {
var nkl = timbux("Đăng");  
if (nkl) {bamchung(nkl);}  
return "LINK_NAY_LOI"; 
}







///////// func cho từng nhiệm vụ 
function igtong(loaiig) {
    
 var XEMAPP = chekig();
 if (XEMAPP == "LINK_NAY_LOI") {velaiig();return"LOI_IG";}
 var TIG = thichig(loaiig);sleep(500); 
 if (TIG == "LINK_NAY_LOI") {velaiig();return"LOI_IG";}
 if (loaiig == 2) {
 var BBL = bambl();sleep(500);
 if (BBL == "LINK_NAY_LOI") {velaiig();return"LOI_IG";}
 var DBL =danbinhluan(binhluan);sleep(500);
 if (DBL == "LINK_NAY_LOI") {velaiig();return"LOI_IG";}
 var NG  = bamgoi();
 if (NG  == "LINK_NAY_LOI") {velaiig();return"LOI_IG";}  
 
 } //// 2 
    velaiig();
}
















