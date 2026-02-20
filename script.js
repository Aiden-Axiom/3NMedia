document.querySelectorAll(".link").forEach(nav => {
    nav.addEventListener("click", () => {
        document.querySelectorAll(".link").forEach(dis => {
            dis.classList.remove("active");
        })

        nav.classList.add("active");

        const parentObj = nav.parentElement;

        const childIndex = [...parentObj.children].indexOf(nav);

        switchTab(childIndex);
    })
});

const pages = document.getElementById("page-selector");

function switchTab(index) {
    pages.style.left = `-${index * 100}vw`;
}

switchTab(4)