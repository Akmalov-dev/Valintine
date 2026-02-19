const yes = document.getElementById("yes");
const no = document.getElementById("no");

yes.addEventListener("click", () => {
    document.body.innerHTML = `
        <div style="
            display:flex;
            justify-content:center;
            align-items:center;
            height:100vh;
            background:linear-gradient(135deg,#ff758c,#ff7eb3);
            color:white;
            font-size:30px;
            font-weight:bold;
            text-align:center;
        ">
            💖 Uraaa! Sovchilar yo'lda! 💖
        </div>
    `;
});

no.addEventListener("click", () => {
    document.body.innerHTML = `
        <div style="
            display:flex;
            justify-content:center;
            align-items:center;
            height:100vh;
            background:linear-gradient(135deg,#ff758c,#ff7eb3);
            color:white;
            font-size:30px;
            font-weight:bold;
            text-align:center;
        ">
            ! Baribir manga tegasan !
        </div>
    `;
})