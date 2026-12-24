export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);
    const url = new URL(request.url);
    const contentType = response.headers.get("content-type") || "";

    if (url.pathname === "/" && contentType.includes("text/html")) {
      return new HTMLRewriter()
        .on('a[href="#contact"]', {
          element(element) {
            element.setAttribute("href", "mailto:gorillalbs@gmail.com");
          }
        })
        .on("#socials", {
          element(element) {
            element.append('<a class="btn alt" href="mailto:gorillalbs@gmail.com">Email Gorilla Labs</a>', { html: true });
          }
        })
        .on("body", {
          element(element) {
            element.append(`<style>
:root{--black:#f7faff;--red:#1478e8;--line:#dce6f0;--muted:#63758a}
html{scroll-behavior:smooth}
body{background:#f7faff;color:#17283b}
.top{background:#fff;color:#52677e;border-color:#e1eaf3}
header{background:rgba(255,255,255,.96);border-color:#dce6f0;backdrop-filter:blur(14px)}
.head,.wrap{max-width:1240px}
.logo{filter:drop-shadow(0 5px 12px rgba(31,93,151,.10))}
nav{color:#233b55}
nav a:hover{color:#1478e8}
.btn{background:linear-gradient(135deg,#1688f5,#075fc8);color:#fff;border-radius:999px;box-shadow:0 8px 22px rgba(20,120,232,.18);transition:transform .2s ease,box-shadow .2s ease}
.btn:hover{transform:translateY(-2px);box-shadow:0 12px 26px rgba(20,120,232,.24)}
.btn.alt{background:#fff;color:#1769bd;border:1px solid #b9d3ed;box-shadow:none}
.hero{background:radial-gradient(ellipse at 83% 48%,rgba(37,142,255,.15),transparent 42%),radial-gradient(ellipse at 12% 8%,rgba(178,216,255,.24),transparent 42%),linear-gradient(135deg,#fff 0%,#f5f9ff 58%,#edf5ff 100%);border-bottom:1px solid #e2edf7}
.kicker{color:#1478e8}
.hero h1{color:#17283b;font-style:normal;letter-spacing:-.055em}
.hero h1 span{color:#1478e8}
.hero p{color:#536a82}
.hero-logo{filter:drop-shadow(0 12px 24px rgba(30,101,170,.14))}
.strip{background:#edf5ff;color:#244b73;border-color:#dce9f7}
.content{color:#17283b}
.content h2{color:#17283b;letter-spacing:-.035em}
.muted{color:#63758a}
.categories,.products{gap:22px}
.cat,.product,.contact{background:linear-gradient(155deg,#fff,#f8fbff);border:1px solid #dce7f2;border-radius:16px;box-shadow:0 10px 30px rgba(34,75,117,.055);color:#20364e}
.cat h3,.product h3{color:#1c3550}
.cat p,.product p{color:#62768b}
.product img{background:linear-gradient(145deg,#fff,#f1f7ff);border:1px solid #e7eef6;border-radius:12px}
.price{color:#176fc9}
.empty{border-color:#b9d2ea;color:#62768b;background:#fff;border-radius:14px}
.contact{border-left:4px solid #1685f2}
.cartlist li{border-color:#e1eaf3}
footer{border-color:#dce6f0;color:#63758a}
.cartbar{background:rgba(255,255,255,.97);border-color:#dce6f0;color:#20364e;box-shadow:0 -8px 28px rgba(28,65,104,.08);backdrop-filter:blur(12px)}
.cartbar small{color:#63758a}
@media(max-width:760px){.head{background:#fff}.hero{padding:52px 0}.content{padding:42px 0}}
</style><script>
              (() => {
                const email = "mailto:gorillalbs@gmail.com";
                const whatsapp = "https://wa.me/61468633645";

                const normalise = (value) => (value || "").replace(/\\s+/g, " ").trim().toLowerCase();

                document.addEventListener("click", (event) => {
                  const target = event.target && event.target.closest
                    ? event.target.closest("button, a, [role='button'], input[type='submit']")
                    : null;
                  const targetText = normalise(target && (target.innerText || target.textContent || target.value));

                  // Only intercept the actual checkout button. Never match text on a
                  // surrounding cart container, which would also catch Add to Bag.
                  if (target && (targetText === "send order via whatsapp" || targetText === "submit order" || targetText === "checkout")) {
                    event.preventDefault();
                    event.stopPropagation();
                    if (typeof event.stopImmediatePropagation === "function") event.stopImmediatePropagation();

                    const removeButtons = Array.from(document.querySelectorAll("button, a, [role='button']"))
                      .filter((node) => normalise(node.innerText || node.textContent) === "remove");
                    const items = removeButtons.map((removeButton) => {
                      // Find the smallest cart row containing this one Remove control.
                      // Using a larger parent can capture the entire bag once per item.
                      let row = removeButton.parentElement;
                      while (row && row !== document.body) {
                        const removeCount = Array.from(row.querySelectorAll("button, a, [role='button']"))
                          .filter((node) => normalise(node.innerText || node.textContent) === "remove").length;
                        const rowText = (row.innerText || row.textContent || "")
                          .replace(/\\bremove\\b/ig, "")
                          .replace(/\\s+/g, " ")
                          .trim();
                        if (removeCount === 1 && rowText) break;
                        row = row.parentElement;
                      }
                      if (!row || row === document.body) return "";
                      return (row.innerText || row.textContent || "")
                        .replace(/\\bremove\\b/ig, "")
                        .replace(/\\s+/g, " ")
                        .trim();
                    }).filter(Boolean);

                    const message = [
                      "Hi Gorilla Labs, I'd like to place an order:",
                      "",
                      ...(items.length ? items.map((item) => "- " + item) : ["Please confirm the items in my bag."]),
                      "",
                      "Please confirm availability and the total. Thank you."
                    ].join("\\n");
                    window.location.href = whatsapp + "?text=" + encodeURIComponent(message);
                    return;
                  }

                  const clickedContact = target && (
                    targetText === "contact" ||
                    targetText === "get in touch" ||
                    targetText === "contact gorilla labs" ||
                    targetText.includes("get in touch") ||
                    targetText.includes("contact gorilla labs")
                  );

                  if (clickedContact) {
                    event.preventDefault();
                    event.stopPropagation();
                    if (typeof event.stopImmediatePropagation === "function") event.stopImmediatePropagation();
                    window.location.href = email;
                  }
                }, true);

                document.querySelectorAll('a[href*="contact"], a[href*="#contact"]').forEach((link) => {
                  link.setAttribute("href", email);
                  link.removeAttribute("target");
                });
              })();
            </script>`, { html: true });
          }
        })
        .transform(response);
    }

    return response;
  }
};