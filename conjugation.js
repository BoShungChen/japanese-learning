function conjugate(word, type){

    var result = {};
    var stem = "";
    var te = "";
    var ta = "";

    if(type.includes("サ行變格") || type.includes("サ變動詞")){

        var base = word.endsWith("する")
            ? word.slice(0,-2)
            : word;

        result = {
            "辭書形":base+"する",
            "ます形":base+"します",
            "ない形":base+"しない",
            "て形":base+"して",
            "た形":base+"した",
            "可能形":base+"できる",
            "意向形":base+"しよう",
            "命令形":base+"しろ",
            "禁止形":base+"するな",
            "條件形":base+"すれば",
            "被動形":base+"される",
            "使役形":base+"させる",
            "使役被動形":base+"させられる"
        };

        return result;
    }

    if(word.endsWith("来る") || word.endsWith("くる")){

        var kana = word.endsWith("くる");
        var prefix = word.slice(0,-2);

        var forms = kana
        ? ["くる","きます","こない","きて","きた",
           "こられる","こよう","こい","くるな",
           "くれば","こられる","こさせる","こさせられる"]
        : ["来る","来ます","来ない","来て","来た",
           "来られる","来よう","来い","来るな",
           "来れば","来られる","来させる","来させられる"];

        var names = [
            "辭書形","ます形","ない形","て形","た形",
            "可能形","意向形","命令形","禁止形",
            "條件形","被動形","使役形","使役被動形"
        ];

        names.forEach(function(n,i){
            result[n] = prefix + forms[i];
        });

        return result;
    }

    if(type.includes("第二類") || type.includes("一段")){

        stem = word.slice(0,-1);

        return {
            "辭書形":word,
            "ます形":stem+"ます",
            "ない形":stem+"ない",
            "て形":stem+"て",
            "た形":stem+"た",
            "可能形":stem+"られる",
            "意向形":stem+"よう",
            "命令形":stem+"ろ",
            "禁止形":word+"な",
            "條件形":stem+"れば",
            "被動形":stem+"られる",
            "使役形":stem+"させる",
            "使役被動形":stem+"させられる"
        };
    }

    if(type.includes("第一類") || type.includes("五段")){

        var end = word.slice(-1);

        stem = word.slice(0,-1);

        var table = {
            "う":["わ","い","え","お","って","った"],
            "く":["か","き","け","こ","いて","いた"],
            "ぐ":["が","ぎ","げ","ご","いで","いだ"],
            "す":["さ","し","せ","そ","して","した"],
            "つ":["た","ち","て","と","って","った"],
            "ぬ":["な","に","ね","の","んで","んだ"],
            "ぶ":["ば","び","べ","ぼ","んで","んだ"],
            "む":["ま","み","め","も","んで","んだ"],
            "る":["ら","り","れ","ろ","って","った"]
        };

        var t = table[end];

        if(!t)return null;

        te = stem+t[4];
        ta = stem+t[5];

        if(word.endsWith("行く") ||
           word.endsWith("いく") ||
           word.endsWith("ゆく")){

            te = stem+"って";
            ta = stem+"った";
        }

        var negative = stem+t[0]+"ない";

        if(word==="ある"){
            negative="ない";
        }

        return {
            "辭書形":word,
            "ます形":stem+t[1]+"ます",
            "ない形":negative,
            "て形":te,
            "た形":ta,
            "可能形":stem+t[2]+"る",
            "意向形":stem+t[3]+"う",
            "命令形":stem+t[2],
            "禁止形":word+"な",
            "條件形":stem+t[2]+"ば",
            "被動形":stem+t[0]+"れる",
            "使役形":stem+t[0]+"せる",
            "使役被動形":stem+t[0]+"せられる"
        };
    }

    return null;
}

function renderConjugation(parent,w){

    var forms = conjugate(w[0],w[4]);

    if(!forms)return;

    var box = document.createElement("details");

    var title = document.createElement("summary");

    title.textContent = "📘 查看動詞活用變化";
    title.style.fontWeight = "bold";

    box.appendChild(title);

    var table = document.createElement("table");

    table.style.width = "100%";
    table.style.borderCollapse = "collapse";
    table.style.marginTop = "12px";

    Object.keys(forms).forEach(function(name){

        var tr = document.createElement("tr");

        var td1 = document.createElement("td");
        var td2 = document.createElement("td");
        var td3 = document.createElement("td");

        td1.textContent = name;
        td2.textContent = forms[name];

        [td1,td2,td3].forEach(function(td){
            td.style.padding = "8px 4px";
            td.style.borderBottom = "1px solid #ddd";
        });

        td2.style.fontWeight = "bold";

        button(td3,"🔊",function(){
            speak(forms[name],0.8);
        });

        tr.appendChild(td1);
        tr.appendChild(td2);
        tr.appendChild(td3);

        table.appendChild(tr);
    });

    box.appendChild(table);

    var note = document.createElement("small");

    note.textContent =
        "活用表依照詞性自動產生，部分特殊動詞及語意限制需另外確認。";

    box.appendChild(note);

    parent.appendChild(box);
}
