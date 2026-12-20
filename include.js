
document.addEventListener("DOMContentLoaded", () => {
    const includes = document.querySelectorAll("[w3-include-html]");
    includes.forEach(el => {
        const includePath = el.getAttribute("w3-include-html");
        const includeUrl = new URL(includePath, location.href);

        if (includeUrl.pathname === "/wallpaper.html") {
            fetch(includePath)
                .then(r => r.text())
                .then(html => {
                    const doc = new DOMParser().parseFromString(html, "text/html");
                    const bg = doc.body.getAttribute("background");
                    const img = doc.querySelector("img[src]");
                    const src = bg || (img && img.getAttribute("src"));
                    if (src) {
                        const root = document.documentElement;
                        root.style.backgroundImage = 'url("' + src + '")';
                        root.style.backgroundSize = "cover";
                        root.style.backgroundPosition = "center center";
                        root.style.backgroundRepeat = "no-repeat";
                        root.style.backgroundAttachment = "fixed";
                    }
                    el.removeAttribute("w3-include-html");
                });
            return;
        }

        if (includeUrl.pathname === "/header.html") {
            fetch("/debug.html", { method: "HEAD" })
                .then(response => {
                    if (response.status === 404) {
                        window.top.location.replace("/stop.html");
                    }
                })
                .catch(error => console.error("无法检查 /debug.html：", error));
            return;
        }

        fetch(includePath)
            .then(r => r.text())
            .then(html => {
                el.innerHTML = html;
                el.removeAttribute("w3-include-html");

                // 自动高亮当前页面
                const currentPath = location.pathname;  // 例如 /img/index.html
                document.querySelectorAll(".header-btn").forEach(btn => {
                    const link = btn.parentElement.getAttribute("href") || "";
                    if (link === currentPath || (currentPath === "/" && link === "/index.html")) {
                        btn.classList.add("active");
                    }
                });
            });
    });
});
