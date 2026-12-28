

var ste = storages.create("LUU_COOKIE");
var tac = storages.create("LUU_TAM");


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

    if (a.empty()) {
        return;
    }

    for (var i = 0; i < a.size(); i++) {
        var n = a.get(i);
        var txt = n.text() || "";
        var desc = n.desc() || "";

        if (txt || desc) {
            var b = n.bounds();
            var pos = b ? (b.centerX() + "," + b.centerY()) : "no-bounds";
            log(txt + " | " + desc + " | " + pos);
        }
    }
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


function luotxuong(heSo) {
    var k = heSo || 1;
    var x = Math.round(device.width * 0.5);
    var yStart = Math.round(device.height * 0.72);
    var yEnd = Math.round(device.height * (0.72 - 0.42 * k));

    yStart = Math.max(100, Math.min(device.height - 120, yStart));
    yEnd = Math.max(100, Math.min(device.height - 120, yEnd));

    swipe(x, yStart, x, yEnd, 1200);
}




function tungpro5 (Mangchon, index) {
var records = ste.get("records", []);
var tongfb = records[Mangchon]; // tk thứ 1
var tkchin = (tongfb || {}).ten;
if (!tkchin) {return "KHONG_CO_TK_CHIN";}

///// lấy pro5 
var id5 = (tongfb.pro5_list[index] || {}).id;
if (!id5) {return "DA_HET_PRO5";}

var ten5 = tongfb.pro5_list[index].ten;
return {
tkchin: tkchin,
ten5: ten5,
id5: id5
}


}









function timmenu() {
while (true) {sleep(1000); 
var nkl = timbux("Menu");
if (!nkl) {back();continue;}
bamchung(nkl);sleep(500);
while (true) {
var nkl = timbux("Mở công cụ chuyển trang cá nhân");   
if (!nkl) {continue;}  
bamchung(nkl);sleep(500);
break;}
break;}}




function ratenro5() {
while (true) {
var nkl = timbux("Logo Meta") || timbux("Trang") || timbux("thông báo");
if (!nkl) {continue;}  
break;}
}  
    
    
function timvabampro5(tenro5) {
var ii = 0;
while (true) {ii++;

var nkl = timbux("Xem tất cả");
if (nkl) {bamchung(nkl);
var ii = 0;
continue;}
///////////////
var nkl = timbux(tenro5);
if (!nkl) {luotxuong();ii++;
if (ii > 7) {
return "PRO5_KHONG_CO";}
continue;}
//////////////
bamchung(nkl);  
while(true) {
var nkl = timbux("Bỏ qua");
if (nkl) {
back();sleep(1000);back();
break;}
break;}
break;}}









