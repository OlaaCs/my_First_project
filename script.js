function showSection(type) {
    let content = document.getElementById("content");

    if(type==="today"){
        content.innerHTML=`🌿   الصلاه على النبي  100<br>🌿 سبحان الله,الحمدلله,لا اله الا الله ,الله اكبر 100    <br>🌿 100 استغفر الله العظيم وأتوب إليه`;
    }
    else if(type==="morning"){
        content.innerHTML=`☀️ أصبحنا وأصبح الملك لله<br>☀️ اللهم بك أصبحنا وبك أمسينا<br>☀️ حسبي الله لا إله إلا هو عليه توكلت وهو رب العرش العظيم`;
    }
    else if(type==="evening"){
        content.innerHTML=`🌙 أمسينا وأمسى الملك لله<br>🌙    اواخر سورة البقره<br>🌙 أعوذ بكلمات الله التامات من شر ماخلق`;
    }
    else if(type==="sleep"){
        content.innerHTML=`😴 باسمك اللهم أموت وأحيا<br>😴 اللهم قني عذابك يوم تبعث عبادك<br>😴 آية الكرسي`;
    }
    else if(type==="prayer"){
        content.innerHTML=`🤲 أستغفر الله (3 مرات)<br>🤲 اللهم أنت السلام ومنك السلام<br>🤲 سبحان الله (33) الحمد لله (33) الله أكبر (34)`;
    }
    else if(type==="prophet"){
        content.innerHTML=` ﷺ اللهم صل وسلم على نبينا محمد<br> ﷺ اللهم صل على محمد وعلى آل محمد<br>  ﷺ كما صليت على إبراهيم وعلى آل ابراهيم انك حميد مجيد`;
    }
    else if(type==="khatma"){
        content.innerHTML=`
        <h3>📖 ختمة القرآن في 30 يوم</h3>
        <p id="progressText"></p>
        <div class="khatma-grid" id="khatmaGrid"></div>
        <div id="duaSection" style="display:none; margin-top:20px;">
            <h4>🤲 دعاء ختم القرآن</h4>
            <p>اللهم ارحمني بالقرآن واجعله لي إماماً ونوراً وهدى ورحمة<br>اللهم ذكرني منه ما نسيت وعلمني منه ما جهلت<br>وارزقني تلاوته آناء الليل وأطراف النهار<br>واجعله حجة لي يا رب العالمين 🤍</p>
        </div>
        `;
        createKhatma();
    }
}

function createKhatma(){
    let grid=document.getElementById("khatmaGrid");
    grid.innerHTML="";
    let progress=0;
    for(let i=1;i<=30;i++){
        let box=document.createElement("div");
        box.classList.add("day-box");
        box.innerText="اليوم "+i;
        if(localStorage.getItem("day"+i)==="done"){box.classList.add("done");progress++;}
        box.onclick=function(){
            if(box.classList.contains("done")){box.classList.remove("done");localStorage.removeItem("day"+i);progress--;}
            else{box.classList.add("done");localStorage.setItem("day"+i,"done");progress++;}
            updateProgress(progress);
        };
        grid.appendChild(box);
    }
    updateProgress(progress);
}

function updateProgress(progress){
    let percent=Math.floor((progress/30)*100);
    document.getElementById("progressText").innerText="📊 نسبة الإنجاز: "+percent+"%";
    if(progress===30){document.getElementById("duaSection").style.display="block";}
    else{document.getElementById("duaSection").style.display="none";}
}