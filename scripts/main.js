const copyIcon = (event) => {
    const copyIcon = document.getElementById("icon-copy");
    const copiedIcon = document.getElementById("icon-copied");

    copiedIcon.classList.add("visible");
    copyIcon.classList.remove("visible");

    setTimeout(() => {
        copiedIcon.classList.remove("visible");
        copyIcon.classList.add("visible");
    }, 1500);

    navigator.clipboard.writeText("verinamichelk@gmail.com");

    // console.log("copied!!");
};
