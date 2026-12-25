var scCookieList = storages.create("LUU_COOKIE");

function motrangchu() {
    var pkg = "com.facebook.katana";
    var cls = "com.facebook.katana.LoginActivity";
    try {
        app.startActivity({
            packageName: pkg,
            className: cls,
            flags: ["FLAG_ACTIVITY_NEW_TASK", "FLAG_ACTIVITY_CLEAR_TOP"]
        });
    } catch (e) {
        app.launch(pkg);
    }
}

function dupc() {
    sleep(500);
    var a = packageName("com.facebook.katana").find();
    if (a.empty()) return;
    for (var i = 0; i < a.length; i++) {
        var n = a[i];
        var txt = n.text() || "";
        var desc = n.desc() || "";
        if (txt || desc) {
            var b = n.bounds();
            var pos = b ? (b.centerX() + "," + b.centerY()) : "no-bounds";
        }
    }
}

function laypro5(Mangchon, Pro5chon) {
    var records = scCookieList.get("records", null);
    if (typeof records === "string") {
        try { records = JSON.parse(records); } catch (e) { records = null; }
    }

    if (Array.isArray(records) && records.length > 0) {
        var acc = records[Mangchon];
        if (!acc || typeof acc !== "object") return "LOI_PRO5";

        var pList = Array.isArray(acc.pro5_list) ? acc.pro5_list : [];
        var pro5 = pList[Pro5chon];
        if (!pro5 || typeof pro5 !== "object") return "LOI_PRO5";

        var uid0 = String(acc.c_user || acc.uid || (String(acc.cookie || "").match(/c_user=([0-9]+)/) || [])[1] || "");
        var name0 = String(acc.ten || acc.name || "");
        var idPro5 = String(pro5.id || pro5.uid || pro5.pro5_id || "");
        var tenPro5 = String(pro5.ten || pro5.name || pro5.title || "");

        return {
            uid0: uid0,
            name0: name0,
            idPro5: idPro5,
            tenPro5: tenPro5,
            cookie: String(acc.cookie || ""),
            proxy: String(acc.proxy || "")
        };
    }

    var list = scCookieList.get("list", []);
    var pro5ByUid = scCookieList.get("pro5_by_uid", {});
    var nameByUid = scCookieList.get("name_by_uid", {});
    var firstCookie = list[Mangchon] || "";
    var uid0Old = (String(firstCookie).match(/c_user=([0-9]+)/) || [])[1] || "";
    var name0Old = uid0Old ? (nameByUid[uid0Old] || "") : "";
    var pro5Old = (pro5ByUid[uid0Old] || [])[Pro5chon];
    if (!pro5Old || typeof pro5Old !== "object") return "LOI_PRO5";

    return {
        uid0: uid0Old,
        name0: name0Old,
        idPro5: pro5Old.id || pro5Old.uid || pro5Old.pro5_id || "",
        tenPro5: pro5Old.name || pro5Old.ten || pro5Old.title || "",
        cookie: String(firstCookie || ""),
        proxy: ""
    };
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

function bamenu() {
    while (true) {
        var nkl = timbux("Menu");
        if (!nkl) { sleep(2000); back(); continue; }
        bamchung(nkl);
        sleep(1000);
        var nkl2 = timbux("Mở công cụ chuyển trang cá nhân");
        bamchung(nkl2);
        sleep(2000);
        break;
    }
}

function bamtentrang(tenpro5) {
    var i = 0;
    while (true) {
        if (typeof running !== "undefined" && running === false) {
            sleep(1000);
            continue;
        }
        i++;
        var nkl = packageName("com.facebook.katana").text(tenpro5).findOne(500);
        if (nkl && nkl.visibleToUser()) {
            bamchung(nkl);
            sleep(2000);
            back();
            return "THANH_CONG";
        }
        luottrang();
        sleep(2000);
        var nklAll = timbux("Xem tất cả");
        if (nklAll) {
            bamchung(nklAll);
            continue;
        }
        if (i > 5) return "PRO5_KHONG_CO";
    }
}

function xembu() {
    var ii = 0;
    while (true) {
        ii++;
        dupc();
        var nkl = timbux("Nút Thích. Hãy nhấn đúp");
        if (nkl) return "TRUA_LAM";
        var nkl2 = timbux("Nhấn đúp và giữ để thay đổi cảm xúc");
        if (nkl2) return "DA_LAM";
        if (ii > 4) return "LINK_NAY_LOI";
        luottu();
    }
}

function bamtongfb() {
    var xml = dupReelsFB();
    var chekx = xml.split('desc="')[1].split('"')[0];
    if (chekx == "Phẫn nộ") return "VIDEO";
    if (chekx == "Thích") return "NOVIDEO";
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

function bamgiu(contim) {
    dupc();
    var nkl = timbux(contim);
    if (!nkl) return false;

    var b = nkl.bounds();
    if (!b) return false;

    var x = b.centerX();
    var y = b.centerY();
    var w = device.width;
    var h = device.height;

   

    press(x, y, 1300);
    sleep(1000);
    dupc();
    return true;
}

function VETRANGCHU() {
    while (true) {
        var nkl = timbux("Menu");
        if (!nkl) { sleep(5000); back(); continue; }
        sleep(3000);
        break;
    }
}


function check3Nut() {
    var i = 0;
    while (i++ < 10) {
        sleep(1000);
        if (timbux("Menu")) break;
        if (i >= 10) return "VIDEOS_LOI";
    }

    var ii = 0;
    while (ii++ < 10) {
        sleep(1000);
        var t = descContains("Nút Thích. Hãy nhấn đúp").exists() || descContains("Nhấn đúp và giữ để thay đổi cảm xúc").exists();
        var bl = descContains("bình luận").exists() || textContains("bình luận").exists();
        var s = descContains("chia sẻ").exists() || textContains("chia sẻ").exists();

        var dem = (t ? 1 : 0) + (bl ? 1 : 0) + (s ? 1 : 0);
        if (dem === 3) return;
        if (dem === 1 || dem === 2) return "VIDEOS_LOI";
        luottu();
    }
    return "VIDEOS_LOI";
}





function bamvaobongbong() {
    var ii = 0;
    while (true) {
        ii++;
        dupc();
        sleep(500);

        var nkl = timbux("Bình luận") || timbux("bình luận");
        if (!nkl) {
            var nodes = packageName("com.facebook.katana").find();
            for (var i = 0; i < nodes.size(); i++) {
                var n = nodes.get(i);
                var s = (String(n.text() || "") + " " + String(n.desc() || "")).toLowerCase();
                var b = n.bounds();
                if (s.indexOf("bình luận") >= 0 && b && b.centerX() >= 0 && b.centerY() >= 0) {
                    nkl = n;
                    break;
                }
            }
        }

        if (!nkl) {
            if (ii > 2) return "LOI_CHUNG";
            luottu();
            sleep(1000);
            continue;
        }

        bamchung(nkl);
        return true;
    }
}

function bamvaobinhluanduoiten() {
    var ii = 0;
    while (true) {
        ii++;
        sleep(1000);
        if (ii > 7) return "LOI_CHUNG";
        dupc();
        sleep(500);
        var nkl = timbux("Bình luận dưới tên") || timbux("Viết bình luận");
        if (!nkl) continue;
        bamchung(nkl);
        break;
    }
}


function danBinhLuan(noiDung) {
    if (!noiDung) return "LOI_CHUNG";
    setClip(noiDung);
    sleep(200);

    var oNhap = packageName("com.facebook.katana").className("android.widget.EditText").findOne(1000);
    if (oNhap && oNhap.paste()) return true;

    return paste();
}

function bamvaonutgoi() {
    dupc();
    sleep(500);
    var nkl = timbux("Gửi");
    if (!nkl) return "LOI_CHUNG";
    bamchung(nkl);
}

function bamcx(loaicx) {
    var nkl = timbux(loaicx);
    if (!nkl) return "LOI_ROI";
    bamchung(nkl);
    return true;
}



function luottu() {
    var x = Math.round(device.width * 0.5);
    swipe(x, Math.round(device.height * 0.62), x, Math.round(device.height * 0.36), 2500);
    sleep(1000);
}


function luottrang() {
    var x = Math.round(device.width * 0.5);
    swipe(x, Math.round(device.height * 0.70), x, Math.round(device.height * 0.30), 900);
    sleep(400);
}

function nvtimfb(loaicx) {
    var hiuon = check3Nut();
    if (hiuon == "VIDEOS_LOI") {
    fbvelai(); return "LOI_ROI";
    }
    
    
    var xemnao = xembu();
    if (xemnao == "LINK_NAY_LOI") { fbvelai(); return "LOI_ROI"; }
    if (xemnao == "TRUA_LAM") {
        var contim = "Nút Thích. Hãy nhấn đúp";
        bamgiu(contim);
        sleep(1000);
        var kiemtra = bamtongfb();
        if (kiemtra == "LOI_NHE") { fbvelai(); return "LOI_ROI"; }
    }
    if (xemnao == "DA_LAM") {
        var contim = "Nhấn đúp và giữ để thay đổi cảm xúc";
        bamgiu(contim);
        sleep(1000);
        var kiemtra = bamtongfb();
        if (kiemtra == "LOI_NHE") { fbvelai(); return "LOI_ROI"; }
        if (kiemtra == "NOVIDEO") { fbvelai(); return "LOI_ROI"; }
    }
    var ketqua = bamcx(loaicx);
    if (ketqua == "LOI_ROI") { fbvelai(); return "LOI_ROI"; }
    fbvelai();
}

function nvcomfb(binhluan) {
    var hiuon = check3Nut();
    if (hiuon == "VIDEOS_LOI") {
    fbvelai(); return "LOI_ROI";
    }

    var kkq1 = bamvaobongbong();
    if (kkq1 === "LOI_CHUNG" || kkq1 === "LOI_ROI") { fbvelai(); return "LOI_TONG"; }

    var kkq2 = bamvaobinhluanduoiten();
    if (kkq2 === "LOI_CHUNG" || kkq2 === "LOI_ROI") { fbvelai(); return "LOI_TONG"; }

    var kkq3 = danBinhLuan(binhluan);
    if (kkq3 === "LOI_CHUNG" || kkq3 === "LOI_ROI") { fbvelai(); return "LOI_TONG"; }

    var kkq4 = bamvaonutgoi();
    if (kkq4 === "LOI_CHUNG" || kkq4 === "LOI_ROI") { fbvelai(); return "LOI_TONG"; }

    sleep(4000);
    back();
    sleep(1000);
    back();
    fbvelai();
    return true;
}