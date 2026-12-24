export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);
    const url = new URL(request.url);
    const contentType = response.headers.get("content-type") || "";

    if (url.pathname === "/" && contentType.includes("text/html")) {
      return new HTMLRewriter()
        .on("head", {
          element(element) {
            element.append(`<style>
              :root{--black:#f5f8fc;--red:#087ee8;--line:#d7e2ee;--muted:#5d6d80;--ice:#f8fbff;--blue:#087ee8;--navy:#10243c}
              html{scroll-behavior:smooth}
              body{background:#f7faff;color:#14263c;font-family:Arial,sans-serif}
              .top{background:#edf5ff;color:#24496d;border-bottom:1px solid #d8e8f7;letter-spacing:.18em}
              header{background:rgba(255,255,255,.96);border-bottom:1px solid #d9e6f2;box-shadow:0 8px 28px rgba(30,75,120,.07);backdrop-filter:blur(14px)}
              .head,.wrap{max-width:1240px}
              .logo{filter:drop-shadow(0 4px 10px rgba(0,110,220,.12))}
              nav{color:#183b5e}
              nav a{transition:color .2s ease}
              nav a:hover{color:#0787f5}
              .btn{background:linear-gradient(135deg,#0b9cf5,#075fc8);border-radius:999px;box-shadow:0 8px 22px rgba(0,120,225,.18);transition:transform .2s ease,box-shadow .2s ease}
              .btn:hover{transform:translateY(-2px);box-shadow:0 12px 28px rgba(0,120,225,.25)}
              .btn.alt{background:#fff;color:#14538a;border:1px solid #b9d2e9;box-shadow:none}
              .hero{position:relative;isolation:isolate;overflow:hidden;padding:76px 0 72px;background:radial-gradient(ellipse at 82% 48%,rgba(0,145,255,.16),transparent 38%),linear-gradient(115deg,#fff 0%,#f2f8ff 58%,#e5f2ff 100%);border-bottom:1px solid #dce9f5}
              .hero:before{content:"";position:absolute;z-index:-1;right:max(2%,calc((100vw - 1240px)/2));top:50%;transform:translateY(-50%);width:min(43vw,520px);height:92%;background-image:url('/media/1000151025.png');background-repeat:no-repeat;background-position:center;background-size:contain;filter:drop-shadow(0 20px 35px rgba(16,67,112,.18));pointer-events:none}
              .hero:after{content:"";position:absolute;z-index:-2;inset:0;background-image:linear-gradient(30deg,transparent 48%,rgba(30,140,235,.045) 49%,transparent 50%),linear-gradient(150deg,transparent 48%,rgba(30,140,235,.04) 49%,transparent 50%);background-size:44px 44px}
              .hero .wrap{position:relative}
              .hero .kicker,.kicker{color:#087ee8}
              .hero h1{color:#112d4a;text-shadow:0 2px 0 #fff;max-width:690px}
              .hero h1 span{color:#087ee8}
              .hero p{color:#536b82;max-width:620px}
              .hero-logo{filter:drop-shadow(0 5px 14px rgba(0,120,220,.12))}
              .strip{background:linear-gradient(90deg,#edf6ff,#fff,#edf6ff);color:#1b527f;border-block:1px solid #d8e8f6}
              .content{padding:62px 0}
              .content h2{color:#142d49;letter-spacing:-.025em}
              .muted{color:#64778a}
              .categories,.products{gap:22px}
              .cat,.product,.contact{background:linear-gradient(145deg,#fff,#f3f8fd);border:1px solid #d7e5f2;border-radius:16px;box-shadow:0 12px 34px rgba(30,75,120,.07);color:#18334f}
              .cat,.product{transition:transform .22s ease,box-shadow .22s ease}
              .cat:hover,.product:hover{transform:translateY(-4px);box-shadow:0 18px 40px rgba(30,95,150,.12)}
              .cat h3,.product h3{color:#153a5d}
              .cat p,.product p{color:#64788c}
              .product img{background:linear-gradient(145deg,#fff,#edf5fc);border-radius:12px}
              .price{color:#0a69bd}
              .empty{border-color:#a9c8e4;color:#607a92;background:#fafdff;border-radius:14px}
              .contact{border-left:4px solid #0787ed}
              .cartlist li{border-bottom-color:#d9e5f0}
              footer{border-top:1px solid #d8e5f1;color:#62758a}
              footer strong{color:#153b60}
              .cartbar{background:rgba(255,255,255,.97);border-top:1px solid #d3e2ef;box-shadow:0 -8px 26px rgba(25,75,120,.08);color:#153653;backdrop-filter:blur(12px)}
              .cartbar small{color:#6c8094}
              @media(max-width:760px){.hero{padding:50px 0 42px}.hero:before{right:-10%;width:58vw;height:68%;opacity:.2}.hero h1{max-width:100%;font-size:clamp(42px,11vw,62px)}.hero p{max-width:100%}.content{padding:44px 0}.head{gap:12px}}
              @media(max-width:470px){.hero:before{right:-18%;width:78vw;height:58%;opacity:.13}.top{letter-spacing:.1em}.cartbar{padding:9px 12px}}
            </style>`, { html: true });
          }
        })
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
            element.append(`<script>
              (() => {
                const email = "mailto:gorillalbs@gmail.com";
                const whatsapp = "https://wa.me/61468633645";
                const normalise = (value) => (value || "").replace(/\\s+/g, " ").trim().toLowerCase();
                document.addEventListener("click", (event) => {
                  const target = event.target && event.target.closest ? event.target.closest("button, a, [role='button'], input[type='submit']") : null;
                  const targetText = normalise(target && (target.innerText || target.textContent || target.value));
                  if (target && (targetText === "send order via whatsapp" || targetText === "submit order" || targetText === "checkout")) {
                    event.preventDefault(); event.stopPropagation();
                    if (typeof event.stopImmediatePropagation === "function") event.stopImmediatePropagation();
                    const removeButtons = Array.from(document.querySelectorAll("button, a, [role='button']")).filter((node) => normalise(node.innerText || node.textContent) === "remove");
                    const items = removeButtons.map((removeButton) => {
                      let row = removeButton.parentElement;
                      while (row && row !== document.body) {
                        const removeCount = Array.from(row.querySelectorAll("button, a, [role='button']")).filter((node) => normalise(node.innerText || node.textContent) === "remove").length;
                        const rowText = (row.innerText || row.textContent || "").replace(/\\bremove\\b/ig, "").replace(/\\s+/g, " ").trim();
                        if (removeCount === 1 && rowText) break;
                        row = row.parentElement;
                      }
                      if (!row || row === document.body) return "";
                      return (row.innerText || row.textContent || "").replace(/\\bremove\\b/ig, "").replace(/\\s+/g, " ").trim();
                    }).filter(Boolean);
                    const message = ["Hi Gorilla Labs, I'd like to place an order:", "", ...(items.length ? [items.map((item) => "- " + item).join(String.fromCharCode(10, 10))] : ["Please confirm the items in my bag."]), "", "Please confirm availability and the total. Thank you."].join(String.fromCharCode(10));
                    window.location.href = whatsapp + "?text=" + encodeURIComponent(message); return;
                  }
                  const clickedContact = target && (targetText === "contact" || targetText === "get in touch" || targetText === "contact gorilla labs" || targetText.includes("get in touch") || targetText.includes("contact gorilla labs"));
                  if (clickedContact) { event.preventDefault(); event.stopPropagation(); if (typeof event.stopImmediatePropagation === "function") event.stopImmediatePropagation(); window.location.href = email; }
                }, true);
                document.querySelectorAll('a[href*="contact"], a[href*="#contact"]').forEach((link) => { link.setAttribute("href", email); link.removeAttribute("target"); });
              })();
            </script>`, { html: true });
          }
        })
        .transform(response);
    }
    return response;
  }
};