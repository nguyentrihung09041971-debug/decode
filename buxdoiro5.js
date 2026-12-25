
function bamchung(nkl) {
    if (!nkl) return;
    var b = nkl.bounds();
    if (!b) return;

    // log("BAM | " + b.centerX() + "," + b.centerY());
    click(b.centerX(), b.centerY());
    sleep(2000);
}

function buxm() {
    app.launchPackage("com.mobile.bumx");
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

function dupbux() {
    sleep(500);
    var a = packageName("com.mobile.bumx").find();
    var ds = [], i = 0;
    while (i < a.size()) {
        var n = a.get(i);
        var t = String(n.text() || n.desc() || "").trim();
        if (t) ds.push(t);
        i++;
    }
    return ds;
}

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




function duoccong() {
    var n = textContains("Số nhiệm vụ đã làm").findOne(1000) || descContains("Số nhiệm vụ đã làm").findOne(1000);
    if (!n) return "THAT_BAI";

    var m = String(n.text() || n.desc() || "").match(/Số nhiệm vụ đã làm:\s*(\d+)/);
    if (m) {
        soNhiemVu = m[1];
        iss = Number(soNhiemVu) || iss;
        ui.run(function() {
            win.timeText.setText("số jobs đã làm: " + soNhiemVu);
        });
    }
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







function dup7() {
sleep(500);
var a = packageName("com.mobile.bumx").find();
var link = "";
for (var n of a) {
var txt = String(n.text() || n.desc() || "");
if (txt.indexOf("Đã sao chép:") >= 0) {
var x = txt.indexOf('"');
var y = txt.lastIndexOf('"');
if (x >= 0 && y > x) {
link = txt.substring(x + 1, y).trim();
}
}
}
return link;
}


function xoacomment() {
storages.create("bumx_link").remove("comment");
}



///// tìm bấm pro5
function _bamNodePro5(nkl) {
    if (!nkl) return false;
    var b = nkl.bounds();
    click(b.centerX(), b.centerY());
    sleep(2000);
    return true;
}

function _bamXacNhanPro5() {
    sleep(1500);
    var nkl = text("Xác nhận").findOne(500) || desc("Xác nhận").findOne(500);
    if (nkl) {
        var b = nkl.bounds();
        click(b.centerX(), b.centerY());
        hetlag();
        sleep(1500);
        return true;
    }
    return false;
}

function _layDanhSachPro5() {
    var a = packageName("com.mobile.bumx").find(), s = "", i = 0;
    while (i < a.size()) {
        var d = String(a.get(i).desc() || "").trim();
        var ten = d.split("\n")[0].trim();
        if (ten) s += ten + "|";
        i++;
    }
    return s;
}

function _dupMoiPro5() {
    var a = packageName("com.mobile.bumx").find(), html = "<hierarchy>", i = 0;
    while (i < a.size()) {
        var n = a.get(i), b = n.bounds();
        html += "<node";
        html += ' text="' + String(n.text() || "").replace(/"/g, "&quot;") + '"';
        html += ' desc="' + String(n.desc() || "").replace(/"/g, "&quot;") + '"';
        html += ' class="' + String(n.className() || "") + '"';
        html += ' bounds="[' + b.left + "," + b.top + "][" + b.right + "," + b.bottom + ']"';
        html += "/>";
        i++;
    }
    return html + "</hierarchy>";
}

function _kiemTraTenPro5(html, targetName) {
    var re = /desc="([^"]*)"/g, m;
    while ((m = re.exec(html))) {
        var ten = m[1].trim().split("\n")[0].trim();
        if (ten == targetName.trim()) return true;
    }
    return false;
}

function chuyenpro5(tenpro5) {
    sleep(1200);
    while (true) {
        var html = _dupMoiPro5();
        if (_kiemTraTenPro5(html, tenpro5)) {
            var a = packageName("com.mobile.bumx").find(), i = 0;
            while (i < a.size()) {
                var n = a.get(i);
                var d = String(n.desc() || "").trim();
                var ten = d.split("\n")[0].trim();
                if (ten == tenpro5.trim()) {
                    _bamNodePro5(n);
                    _bamXacNhanPro5();
                    return true;
                }
                i++;
            }
        }
        var truoc = _layDanhSachPro5();
        var w = device.width;
        var h = device.height;
        var x = w / 2;
        var y1 = h * 0.80;
        var y2 = h * 0.45;
        swipe(x, y1, x, y2, 1000);
        sleep(1500);
        _dupMoiPro5();
        var sau = _layDanhSachPro5();
        if (truoc == sau) {
            back();
            return "KHONG_CO_TK";
        }
    }
}



function lay_cx() {
    hetlag();
    var cx_id = "";
    var loaicx = "";

    dup();
    sleep(300);

    var a = packageName("com.mobile.bumx").find();
    for (var i = 0; i < a.size(); i++) {
        var node = a.get(i);
        var t1 = String(node.text() || "");
        var t2 = String(node.desc() || "");
        var txt = (t1 + " " + t2).toLowerCase();

        if (txt.indexOf("bấm like") >= 0) {
            cx_id = "1635855486666999";
            loaicx = "Thích";
            return [cx_id, loaicx];
        }
        if (txt.indexOf("cảm xúc love") >= 0) {
            cx_id = "1678524932434102";
            loaicx = "Yêu thích";
            return [cx_id, loaicx];
        }
        if (txt.indexOf("cảm xúc thương thương") >= 0) {
            cx_id = "613557422527858";
            loaicx = "Thương thương";
            
            return [cx_id, loaicx];
        }
        if (txt.indexOf("cảm xúc haha") >= 0) {
            cx_id = "115940658764963";
            loaicx = "Haha";
            return [cx_id, loaicx];
        }
        if (txt.indexOf("cảm xúc wow") >= 0) {
            cx_id = "478547315650144";
            loaicx = "Wow";
            return [cx_id, loaicx];
        }
        if (txt.indexOf("cảm xúc buồn") >= 0) {
            cx_id = "908563459236466";
            loaicx = "Buồn";
            return [cx_id, loaicx];
        }
        if (txt.indexOf("cảm xúc tức giận") >= 0) {
            cx_id = "444813342392137";
            loaicx = "Phẫn nộ";
            return [cx_id, loaicx];
        }
    }
    return "LOI_CAM_XUC";
}





function chuyenChuThuong(s) {
    var map = {
        "ᴀ":"a","ʙ":"b","ᴄ":"c","ᴅ":"d","ᴇ":"e","ꜰ":"f","ɢ":"g","ʜ":"h","ɪ":"i","ᴊ":"j",
        "ᴋ":"k","ʟ":"l","ᴍ":"m","ɴ":"n","ᴏ":"o","ᴘ":"p","ǫ":"q","ʀ":"r","ꜱ":"s","ᴛ":"t",
        "ᴜ":"u","ᴠ":"v","ᴡ":"w","ʏ":"y","ᴢ":"z",
        "𝟶":"0","𝟷":"1","𝟸":"2","𝟹":"3","𝟺":"4","𝟻":"5","𝟼":"6","𝟽":"7","𝟾":"8","𝟿":"9",
        "𝟎":"0","𝟏":"1","𝟐":"2","𝟑":"3","𝟒":"4","𝟓":"5","𝟔":"6","𝟕":"7","𝟖":"8","𝟗":"9",
        "𝟬":"0","𝟭":"1","𝟮":"2","𝟯":"3","𝟰":"4","𝟱":"5","𝟲":"6","𝟳":"7","𝟴":"8","𝟵":"9"
    };
    var kq = String(s || "");
    for (var k in map) {
        kq = kq.split(k).join(map[k]);
    }
    return kq;
}

function tachKyTuChan(s) {
    return chuyenChuThuong(String(s || ""))
        .normalize("NFKC")
        .replace(/[\u200B-\u200D\uFEFF]/g, "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d")
        .replace(/[^a-z0-9]/g, "");
}

function tachCoDau(s) {
    return chuyenChuThuong(String(s || ""))
        .normalize("NFKC")
        .replace(/[\u200B-\u200D\uFEFF]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/g, "");
}

function checkComment(noiDung) {
    var raw = String(noiDung || "").trim();
    if (!raw) return { ok: false, lyDo: "RONG" };

    var coDau = tachCoDau(raw);
    var sach = tachKyTuChan(raw);
    if (!sach) return { ok: false, lyDo: "RONG" };

    var norm = chuyenChuThuong(raw)
        .normalize("NFKC")
        .replace(/[\u200B-\u200D\uFEFF]/g, "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d")
        .replace(/\s+/g, " ")
        .trim();

    if (/l[ôo]+[đd][eê]/.test(coDau) || sach.indexOf("lode") >= 0) {
        return { ok: false, lyDo: "LO_DE" };
    }

    var tuKhoa = [
        "kun99", "s8v", "s8ukx", "s8t22", "s8pk", "su888", "789bet", "jun88", "new88", "hi88", "shbet",
        "f8bet", "mb66", "go88", "sunwin", "b52", "hitclub", "rikvip", "vip79", "789club", "iwin",
        "fb88", "w88", "m88", "188bet", "fun88", "bk8", "kubet", "thabet", "qh88", "debet",
        "king88", "u888", "ok9", "bet88", "cwin", "vwin", "bong88", "sbobet", "1xbet", "dafabet",
        "ucw88", "sv388", "ae888", "bj88", "ee88", "sm66", "ev88", "qh99", "typhu88", "five88",
        "luck8", "sin88", "red88", "oxbet", "zo88", "yo88", "gem88", "vic88", "man88", "sumvip",
        "nhatvip", "b29", "789win", "win79", "tx88", "ta88", "deb68", "fc88", "kubet77", "kubet88",
        "taixiu", "xocdia", "baucua", "nohu", "cado", "cacuoc", "datcuoc", "danhbac", "choibac",
        "casino", "nhacai", "keonhacai", "soicau", "gamebai", "doithuong", "banca", "quayhu",
        "slotgame", "freebet", "jackpot", "baccarat", "roulette", "poker", "keoxien", "keobong",
        "keochaua", "keochauau", "keotaixiu", "keorung", "keochap", "tylekeo", "danhde", "ghide",
        "lokhan", "bachthu", "dande", "3cang", "4cang", "chotso", "caulo", "xoso", "daiga",
        "choidaga", "naprut", "hoantra", "giftcode", "codetan", "trangbet", "webbet", "linkbet",
        "kichdong", "bieutinh", "phandong", "latdo", "baoloan", "chongpha", "phahoai", "noiloan",
        "dapha", "keugoi", "xuyentac", "chongdoi", "khungbo", "giet", "dotnha", "timtannha",
        "chomaychet", "coichungtao", "danhchet", "xienchet", "chemchet", "trathu", "domau",
        "sanlung", "conmemay"
    ];

    for (var i = 0; i < tuKhoa.length; i++) {
        var k = tachKyTuChan(tuKhoa[i]);
        if (k && sach.indexOf(k) >= 0) {
            return { ok: false, lyDo: "TU_KHOA: " + tuKhoa[i] };
        }
    }

    if (/[a-z0-9]{2,12}(cham|dot)(live|com|net|org|vn|tv|vip|pro|xyz|io|cc|me|club|bet)/.test(sach)) {
        return { ok: false, lyDo: "TEN_MIEN_LACH" };
    }

    if (/[a-z]{2,6}(66|77|88|99|68|79|168|668|888|999|666|777)/.test(sach)) {
        return { ok: false, lyDo: "CHAN_MA_NHA_CAI" };
    }

    if (/(vao choi|choi thu|ben do|nha kinh|nha deu|nha qua|nha khung)/.test(norm) && /(nha|bet|keo|cuoc|vip|nohu|slot|live)/.test(norm)) {
        return { ok: false, lyDo: "NGU_CANH_NHA_CAI" };
    }

    var diem = 0;
    if (/\b\d+\s*(k|m|b|tr|trieu|cu|xi|lit|chai)\b/.test(norm)) diem++;
    if (/(nha|hut|lum|hup|go|ve bo|chay acc|vao keo|trang nao|vong|chien|nhan\s*max|nap|rut|vip|bet|keo|cuoc)/.test(norm)) diem++;
    if (/(trang|web|link|app|site|zalo|tele|nhom|group|ib|inbox|ben do|ben kia|san nay|cong game)/.test(norm)) diem++;

    if (diem >= 2) {
        return { ok: false, lyDo: "NGU_CANH_CO_BAC (" + diem + ")" };
    }

    return { ok: true, lyDo: "" };
}





function bcndvp() {
    while (true) {
        hetlag();
        dup();
        sleep(500);
        var nkl = timbux("Báo cáo nội dung vi phạm");
        if (!nkl) { sleep(1000); continue; }
        bamchung(nkl);     
        break;
    }
    
    while (true) {
        hetlag();
        dup();
        sleep(500);
        var nkl = timbux("Xác nhận");
        if (!nkl) { sleep(1000); continue; }
        bamchung(nkl);     
        break;
    }
    
}





function bamvaoktvtk() {
    while (true) {
        hetlag();
        dup();
        
        var nkl = timbux("Tài khoản");
        if (!nkl) { continue; }
        hetlag();
        bamchung(nkl);
        break;
    }
    while (true) {
        hetlag();
        dup();
        
        var nkl = timbux("Kiếm tiền");
        if (!nkl) { continue; }
        hetlag();
        bamchung(nkl);
        
        var sd = laySoDu();

        
        break;
    }
}

function bamvaodtdd() {
    while (true) {
        hetlag();
        dup();
        
        var nkl = timbux("Đổi tài khoản đang dùng");
        if (!nkl) { luotxuong(); continue; }
        hetlag();
        bamchung(nkl);
        break;
    }
}

function bamvaotkfbdd() {
    while (true) {
        hetlag();
        dup();
        
        var nkl = timbux("Tài khoản Facebook đang dùng");
        if (!nkl) { continue; }
        hetlag();
        bamchung(nkl);
       

        break;
    }
}









function bamvaonvnn() {
    while (true) {
        hetlag();
        dup();
        sleep(200);
        
        var nkl = timbux("Vui lòng đăng xuất");
        if (nkl) {exit;}
        
        
        var nkl = timbux("Tải nhiệm vụ ngẫu nhiên");
        if (nkl) { break;}
        luotxuong();
        continue;
    }

    while (true) {
        hetlag();
        dup();
        sleep(500);
        var nkl = timbux("Vui lòng đăng xuất");
        if (nkl) {exit;}       
        var nkl = timbux("Bạn có nhiều nhiệm vụ chưa làm xong");
        if (nkl) { back(); break; }
        nkl = timbux("Tải nhiệm vụ ngẫu nhiên");
        if (nkl) { bamchung(nkl); continue; }
        back();
        continue;
    }

    var iipl = 0;
    while (true) {
        iipl++;
        if (iipl > 12) { break; }
        luotmanh();
        continue;
    }
}



function bamvaonvfb() {
   while (true) {
        hetlag();
        dup();
        sleep(200);
        
        var nkl = timbux("Vui lòng đăng xuất");
        if (nkl) {exit;}
        
        
        var nkl = timbux("Job Facebook");
        if (nkl) { break;}
        luotxuong();
        continue;
    }

    while (true) {
        hetlag();
        dup();
        sleep(500);
        var nkl = timbux("Vui lòng đăng xuất");
        if (nkl) {exit;}       
        var nkl = timbux("Bạn có nhiều nhiệm vụ chưa làm xong");
        if (nkl) { back(); break; }
        nkl = timbux("Job Facebook");
        if (nkl) { bamchung(nkl); continue; }
        back();
        continue;
    }

    var iipl = 0;
    while (true) {
        iipl++;
        if (iipl > 12) { break; }
        luotmanh();
        continue;
    }
    
}



function bamvaonvtik() {
   while (true) {
        hetlag();
        dup();
        sleep(200);
        
        var nkl = timbux("Vui lòng đăng xuất");
        if (nkl) {exit;}
        
        
        var nkl = timbux("Job Tiktok");
        if (nkl) { break;}
        luotxuong();
        continue;
    }

    while (true) {
        hetlag();
        dup();
        sleep(500);
        var nkl = timbux("Vui lòng đăng xuất");
        if (nkl) {exit;}       
        var nkl = timbux("Bạn có nhiều nhiệm vụ chưa làm xong");
        if (nkl) { back(); break; }
        nkl = timbux("Job Tiktok");
        if (nkl) { bamchung(nkl); continue; }
        back();
        continue;
    }

    var iipl = 0;
    while (true) {
        iipl++;
        if (iipl > 12) { break; }
        luotmanh();
        continue;
    }
    
}








function bamvaolam() {
    sleep(1000);
    var list = text("Làm").find();
    if (list.empty()) list = desc("Làm").find();
    var n = list.get(list.size() - 1), b = n.bounds();
    click(b.centerX(), b.centerY());
    hetlag();
}

function bamvaodsl() {
    hetlag();
    dup();
    sleep(500);
    var nkl = timbux("đủ số lượng");
    if (nkl) { return "DSL_ROI"; }
}

function bamvaoqv() {
    
    while (true) {
       
        hetlag();      
        
        
        dup();
        sleep(500);
        var nkl = timbux("Quay về");
        if (!nkl) {continue;}
        bamchung(nkl);
        break;
    }
}

function bamvaoxong() {
    while (true) {
        hetlag();
        dup();
        sleep(500);
        var nkl = timbux("Xong");
        if (!nkl) { sleep(1000); continue; }
        
        bamchung(nkl);
        duoccong();
        break;
    }
}

function bamvaomobv() {
    while (true) {
        hetlag();
        dup();
        sleep(500);
        var nkl = timbux("Mở bài viết");
        if (!nkl) { sleep(1000); hetlag(); continue; }
        bamchung(nkl);
        break;
    }
}


function bvnvp() {
    while (true) {
        hetlag();
        dup();
        sleep(200);
        var nkl = timbux("Bài viết này vi phạm");
        if (!nkl) {continue;}       
        bamchung(nkl);
        break;
    }
    }

function bamvaobaoloi() {
    while (true) {
        hetlag();
        dup();
        sleep(500);
        var nkl = timbux("Báo lỗi");
        if (!nkl) { sleep(1000); hetlag(); continue; }
        bamchung(nkl);
        break;
    }
}

function bamvaosaochep() {
    while (true) {
        hetlag();
        dup();
        sleep(500);
        var nkl = timbux("Sao chép");
        if (!nkl) {continue;}
        bamchung(nkl);break;
        }
}

function baoloitik() {
    while (true) {
        sleep(1000);
        var nkl = timbux("Bỏ Job");
        if (!nkl) { continue; }
        bamchung(nkl);
        break;
    }
    while (true) {
        sleep(1000);
        var nkl = timbux("Quay về");
        if (!nkl) { continue; }
        bamchung(nkl);
        break;
    }
}

function bamvaobojob() {
    var list = text("Bỏ job").find();
    if (list.empty()) {
        list = desc("Bỏ job").find();
    }
    if (!list.empty()) {
        var n = list.get(list.size() - 1);
        var b = n.bounds();
        click(b.centerX(), b.centerY());
        hetlag();
        sleep(1000);
        back();
        sleep(2000);
        return true;
    }
    return false;
}





////// của ig 
function mobaivietig() {  
while (true) {
        hetlag();
        dup();
        sleep(500);
        var nkl = timbux("Mở bài viết Instagram");
        if (!nkl) { sleep(1000); hetlag(); continue; }
        bamchung(nkl);
        break;
    } 
}



//////// của theard
function mobaiviettimthe() {  
while (true) {
        hetlag();
        dup();
        sleep(500);
        var nkl = timbux("Mở bài viết và thả tym bài viết đầu tiên");
        if (!nkl) { sleep(1000); hetlag(); continue; }
        bamchung(nkl);
        break;
    } 
}










function luucomment() {
    var nodes = packageName("com.mobile.bumx").find();
    var btn = null, cmt = "", bestDist = 999999;

    for (var i = 0; i < nodes.size(); i++) {
        var n = nodes.get(i);
        var t = String(n.text() || "").trim();
        var d = String(n.desc() || "").trim();
        if (t === "Sao chép" || d === "Sao chép") { btn = n; break; }
    }

    if (btn) {
        var bb = btn.bounds();
        for (var i = 0; i < nodes.size(); i++) {
            var n = nodes.get(i);
            var t = String(n.text() || "").trim();
            if (!t || t === "Sao chép" || t.indexOf("Chú ý:") === 0 || t.indexOf("App đã sao chép") === 0) continue;
            var b = n.bounds();
            var dy = Math.abs(b.centerY() - bb.centerY());
            if (dy < 120 && b.centerX() < bb.centerX() && dy < bestDist) { bestDist = dy; cmt = t; }
        }
    }

    if (!cmt) {
        try { var clip = getClip(); if (clip) cmt = String(clip).trim(); } catch (e) {}
    }

    if (!cmt) return false;
    storages.create("bumx_link").put("comment", cmt);
    return true;
}




function hetnv() {
    hetlag();
    var nkl = timbux("Bạn chưa nhận nhiệm vụ nào");
    if (nkl) { return "HET_NHIEM_VU"; }
    var ds = dupbux(), loaii = null;
    var arr = String(ds).split("Loại"), i = arr.length - 1;
    if (i > 0) {
        var a = arr[i].trim().split(/\r?\n/);
        if (a.length > 0) loaii = a[0].trim();
    }
    return loaii;
}


function luotxuong(heSo) {
    var k = heSo || 1;
    var x = Math.round(device.width * 0.5);
    var yStart = Math.round(device.height * 0.72);
    var yEnd = Math.round(device.height * (0.72 - 0.42 * k));

    yStart = Math.max(100, Math.min(device.height - 120, yStart));
    yEnd = Math.max(100, Math.min(device.height - 120, yEnd));

    swipe(x, yStart, x, yEnd, 3700);
}


function luotmanh(heSo) {
    var k = heSo || 1;
    var x = Math.round(device.width * 0.5);
    var yStart = Math.round(device.height * 0.72);
    var yEnd = Math.round(device.height * (0.72 - 0.42 * k));

    yStart = Math.max(100, Math.min(device.height - 120, yStart));
    yEnd = Math.max(100, Math.min(device.height - 120, yEnd));

    swipe(x, yStart, x, yEnd, 900);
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
