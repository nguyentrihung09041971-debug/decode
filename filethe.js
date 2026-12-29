


function velaithe() {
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





function deBinhLuanThreads() {
var list = packageName("com.instagram.barcelona").find();
var best = null;
var bestY = 999999;
for (var i = 0; i < list.size(); i++) {
var n = list.get(i);
var d = n.desc() || "";
var t = n.text() || "";
if (d.indexOf("Trả lời") >= 0 || d.indexOf("Reply") >= 0 || t == "54") {
var b = n.bounds();
if (b && b.width() > 0 && b.height() > 0 && b.centerY() < bestY) {
best = n;
bestY = b.centerY();
}
}
}
if (!best) {
log("Khong tim thay nut binh luan tren");
return false;
}
var b = best.bounds();
var x = b.centerX();
var y = b.centerY();
if (best.longClickable()) {
if (best.longClick()) {
sleep(800);
return true;
}
}
press(x, y, 750);
sleep(800);
return true;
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


function luotthe() {
    var x = Math.round(device.width * 0.5);
    swipe(x, Math.round(device.height * 0.62), x, Math.round(device.height * 0.36), 2500);
    sleep(1000);
}


function chekthe() {
var t0 = Date.now();
while (Date.now() - t0 < 8000) {
var pkg = currentPackage();
if (pkg === "com.mobile.bumx" && Date.now() - t0 > 3500) return "LINK_NAY_LOI";
if (pkg === "com.instagram.barcelona") return true;
if (packageName("com.instagram.barcelona").findOnce()) return true;
sleep(250);
}
return "LINK_NAY_LOI";
}



///// thích 
function bamthich() {  
var ii = 0;
while(true) {
var nkl = timbux("Thích");  
if (!nkl) {ii++;
if (ii > 3) {return"LINK_NAY_LOI";}  
luotthe();sleep(500);
continue;} 
bamchung(nkl);
break;}
}


//// Theo dõi
function bamtheodoi() {  
var ii = 0;
while(true) {
var nkl = timbux("Theo dõi");  
if (!nkl) {ii++;
if (ii > 3) {return"LINK_NAY_LOI";}  
luotthe();sleep(500);
continue;} 
bamchung(nkl);
break;}
}





////// commen
function tyo () {  
var ii = 0;
while(true) {
var nkl = timbux("Trả lời");  
if (!nkl) {ii++;
if (ii > 3) {return"LINK_NAY_LOI";break;}  
luotthe();sleep(500);
continue;}
deBinhLuanThreads();break;
}
}

function danbinhluan(noiDung) {
    if (!noiDung) return "LINK_NAY_LOI";
    setClip(noiDung);
    sleep(200);
    var oNhap = packageName("com.instagram.barcelona").className("android.widget.EditText").findOne(1000);
    if (oNhap && oNhap.paste()) return true;
    return paste();
}

function dangbl () {  
var nkl = timbux("Đăng");  
if (!nkl) {return"LINK_NAY_LOI";}
bamchung(nkl);  
}
function xembl () { 
var ii = 0;
while(true) {ii++; sleep(1000);
var nkl = timbux("Đã đăng");  
if (nkl) {log("đã đang");break;}
if (ii > 15) {return"LINK_NAY_LOI";}
continue;}
}






function nvcomthe(binhluan) {  
var CHEKTHE =   chekthe(); 
if (CHEKTHE == "LINK_NAY_LOI") {velaithe();return"LOI_THE";}  
var TYO =   tyo(); 
if (TYO == "LINK_NAY_LOI") {velaithe();return"LOI_THE";}  
var DBL =   danbinhluan(binhluan); 
if (DBL == "LINK_NAY_LOI") {velaithe();return"LOI_THE";}  
var DANGBL =   dangbl(); 
if (DANGBL == "LINK_NAY_LOI") {velaithe();return"LOI_THE";}  
var XEMBL = xembl(); 
if (XEMBL == "LINK_NAY_LOI") {velaithe();return"LOI_THE";}  
velaithe();
}


function nvthichthe() {  
var CHEKTHE =   chekthe(); 
if (CHEKTHE == "LINK_NAY_LOI") {velaithe();return"LOI_THE";}  
var THICHTHE = bamthich(); 
if (THICHTHE == "LINK_NAY_LOI") {velaithe();return"LOI_THE";}  
velaithe();
}


function nvtheodoithe() {  
var CHEKTHE =   chekthe(); 
if (CHEKTHE == "LINK_NAY_LOI") {velaithe();return"LOI_THE";}  
var BTDTHE = bamtheodoi(); 
if (BTDTHE == "LINK_NAY_LOI") {velaithe();return"LOI_THE";}  
velaithe();
}








  //threads.start(function (){
  //mothe();sleep(500);

  //var binhluan = "chào cả nhà";
  //var NVCOMTHE = nvcomthe(binhluan);




//});









