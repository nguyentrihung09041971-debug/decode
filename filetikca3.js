
{







function duptong() {
    sleep(500);
    var a = packageName("com.ss.android.ugc.trill").find(), i = 0, n, b, arr = [];
    while (i < a.size()) {
        n = a.get(i);
        if (n.visibleToUser() && (n.text() || n.desc())) {
            b = n.bounds();
            arr.push({
                text: String(n.text() || ""),
                desc: String(n.desc() || ""),
                x: b.centerX(),
                y: b.centerY()
            });
        }
        i++;
    }
    return arr;
}


function dup() {
    sleep(500);
    var a = packageName("com.mobile.bumx").find();
    for (var i = 0; i < a.size(); i++) {
        var n = a.get(i);
        if (n.text() || n.desc()) {
            var b = n.bounds();
            // log(n.text() + " | " + n.desc() + " | " + b.centerX() + "," + b.centerY());
        }
    }
}





function xemthich() {
    var kq = duptong();
    var nnk = kq.find(function(n) { return n.desc.indexOf("Thích video") == 0; });
    if (nnk) {
        click(nnk.x, nnk.y);
        sleep(1000);
        return "O_K";
    }
    nnk = kq.find(function(n) { return n.desc == "Đã thích video"; });
    if (nnk) { return "DA_LAM_TRUOC_ROI"; }
    return "KHONG_TIM_THAY";
}

function thatimtok() {
    var kq = xemthich();
    if (kq == "DA_LAM_TRUOC_ROI") { return "LOI_TIK"; }
    if (kq == "KHONG_TIM_THAY") { return "LOI_TIK"; }
    return "THANH_CONG";
}

////////// bấm FOLO Tiktok
function bamfolo() {
    sleep(500);
    var a = packageName("com.ss.android.ugc.trill").find(), i = 0;
    while (i < a.size() && a.get(i).text() != "Follower") i++;
    if (i == a.size()) return "KHONG_TIM_THAY";
    i += 2;
    while (i < a.size() && a.get(i).text() != "Tài khoản được đề xuất") {
        var n = a.get(i);
        if (n.visibleToUser() && n.text() == "Follow") {
            var b = n.bounds();
            return [b.centerX(), b.centerY()];
        }
        i++;
    }
    return "FO_LO_TRUOC";
}




/////// comment
function xemcomtrua(binhluan) {
var nkl = timbux(binhluan);
if (!nkl) {return "TRUA_BL";}
return "DA_BINH_LUAN";   
}


function bamGui(binhluan) {
    var nkl = timbux("Đọc hoặc viết bình luận");
    if (!nkl) return "KHONG_TH";

    bamchung(nkl);
    sleep(1000);

    nkl = timbux("Thêm bình luận");
    if (!nkl) return "KHONG_TH";

    bamchung(nkl);
    sleep(2000);

    var nd = String(binhluan || "");
    if (!nd.trim()) return "KHONG_TH";

    setClip(nd);
    sleep(300);

    var o = className("EditText").focused(true).findOnce() ||
            className("EditText").visibleToUser(true).findOnce();

    if (!o) return "KHONG_TH";

    o.paste();
    sleep(1000);

    o = className("EditText").focused(true).findOnce() ||
        className("EditText").visibleToUser(true).findOnce() || o;

    if (!o.text() || o.text().trim() === "") {
        return "KHONG_TH";
    }

    // Lay vi tri o nhap lam moc
    var ref = o.bounds();

    var ds = packageName("com.ss.android.ugc.trill")
        .visibleToUser(true).find();

    var nutGui = null;
    var dienTich = 999999999;

    for (var i = 0; i < ds.size(); i++) {
        var n = ds.get(i);
        if (!n.clickable()) continue;

        var b = n.bounds();

        if (b.top < ref.bottom) continue;
        if (b.centerX() < ref.centerX()) continue;

        var w = b.width();
        var h = b.height();

        if (w < 35 || h < 35) continue;
        if (w > ref.width() * 0.30) continue;
        if (h > ref.height() * 1.2) continue;
        if (b.top - ref.bottom > ref.height() * 1.2) continue;

        var dt = w * h;

        if (dt < dienTich) {
            dienTich = dt;
            nutGui = n;
        }
    }

    if (!nutGui) {
        log("KHONG_TIM_THAY_NUT_GUI");
        return "KHONG_TH";
    }

   // log("NODE GUI: " + nutGui.bounds());

    try {
        if (nutGui.click()) {
            sleep(1000);
            return true;
        }

        var p = nutGui.parent();

        while (p) {
            if (p.clickable() && p.click()) {
                sleep(1000);
                return true;
            }
            p = p.parent();
        }
    } catch (e) {
     //   log("LOI BAM GUI: " + e);
    }

    return "KHONG_TH";
}



function tongchek() { 
var ii = 0;  
while (true) {
var nkl = timbux("Hồ sơ") || timbux("Nhắn tin");  
if (nkl) {break;}
ii++;
if (ii > 4) {return "LINK_NAY_LOI";break;}
sleep(500);continue;}
}













function chekmo() {
var t0 = Date.now();
while (Date.now() - t0 < 8000) {
var pkg = currentPackage();
if (pkg === "com.mobile.bumx" && Date.now() - t0 > 3500) return "MO_LOI";
if (pkg === "com.ss.android.ugc.trill") return true;
if (packageName("com.ss.android.ugc.trill").findOnce()) return true;
sleep(250);
}
return "MO_LOI";
}






function nvthatim() {   
var CHEKMO = chekmo();
if (CHEKMO == "MO_LOI") {velaiapp(); sleep(1000); return "LOI_TIK";}
var TONGCHEK = tongchek();
if (TONGCHEK == "LINK_NAY_LOI") {velaiapp(); sleep(1000); return "LOI_TIK";}



var kq = xemthich();
if (kq == "DA_LAM_TRUOC_ROI") { velaiapp(); sleep(1000); return "LOI_TIK"; }
if (kq == "KHONG_TIM_THAY") { velaiapp(); sleep(1000); return "LOI_TIK"; }
velaiapp();   
}


function nvfolo() {
var CHEKMO = chekmo();
if (CHEKMO == "MO_LOI") {velaiapp(); sleep(1000); return "LOI_LO";}
var TONGCHEK = tongchek();
if (TONGCHEK == "LINK_NAY_LOI") {velaiapp(); sleep(1000); return "LOI_LO";}
var vkk = 0;
while (true) {
vkk++;
var kq = bamfolo();
if (kq == "KHONG_TIM_THAY") {velaiapp(); sleep(1000); return "LOI_LO"; }
if (vkk == 1) {
if (kq == "FO_LO_TRUOC") {velaiapp(); sleep(1000); return "LOI_LO"; }
}
if (vkk == 2) {
if (kq == "FO_LO_TRUOC") {velaiapp();return; }
velaiapp();
return "LOI_LO";
}
click(kq[0], kq[1]);
sleep(2000);
swipe(device.width * .25, device.height * .20, device.width * .25, device.height * .85, 1000);
sleep(2000);
}
}



function nvmentik(binhluan) {
var CHEKMO = chekmo();
if (CHEKMO == "MO_LOI") {velaiapp(); sleep(1000); return "LOI_COM";}

var TONGCHEK = tongchek();
if (TONGCHEK == "LINK_NAY_LOI") {velaiapp(); sleep(1000); return "LOI_COM";}


var kop = bamGui(binhluan);
if (kop == "KHONG_TH") {
velaiapp(); sleep(1000);
return "LOI_COM";
}

sleep(1000);
var hap = xemcomtrua(binhluan);
if (hap == "TRUA_BL") {
velaiapp(); sleep(1000);
return "LOI_COM";
} 
velaiapp();
    
    
}








function velaiapp() {
    sleep(1000);
    app.launchPackage("com.mobile.bumx");
    sleep(1000);
}

function hetlag() {
    sleep(1000);
    while (
        text("Đang xử lý").exists() || desc("Đang xử lý").exists() ||
        textContains("Đang xử lý").exists() || descContains("Đang xử lý").exists() ||
        text("Đang đăng nhập").exists() || desc("Đang đăng nhập").exists() ||
        textContains("Đang đăng nhập").exists() || descContains("Đang đăng nhập").exists()
    ) { sleep(1000); }
    return true;
}





function timbux(loai) {
    var arr = text(loai).find();
    for (var i = 0; i < arr.size(); i++) {
        var nkl = arr.get(i);
        var b = nkl.bounds();
        if (b.centerX() >= 0 && b.centerY() >= 0) return nkl;
    }
    arr = desc(loai).find();
    for (var i = 0; i < arr.size(); i++) {
        var nkl = arr.get(i);
        var b = nkl.bounds();
        if (b.centerX() >= 0 && b.centerY() >= 0) return nkl;
    }
    arr = textContains(loai).find();
    for (var i = 0; i < arr.size(); i++) {
        var nkl = arr.get(i);
        var b = nkl.bounds();
        if (b.centerX() >= 0 && b.centerY() >= 0) return nkl;
    }
    arr = descContains(loai).find();
    for (var i = 0; i < arr.size(); i++) {
        var nkl = arr.get(i);
        var b = nkl.bounds();
        if (b.centerX() >= 0 && b.centerY() >= 0) return nkl;
    }
    return null;
}
