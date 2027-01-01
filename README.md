# clortho.com

The static website for [Clortho](https://github.com/KubiqIO/clortho), an open-source license server from [Kubiq](https://kubiq.io/). GitHub Pages serves the contents of `docs/` directly. The example requests and responses run entirely in the browser.

## Preview

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

Open [localhost:8000](http://localhost:8000/). The site has no build step, third-party scripts, or external font requests.

## Publish with GitHub Pages

1. Push the site to `main` in `KubiqIO/clortho-website`.
2. In [Settings → Pages](https://github.com/KubiqIO/clortho-website/settings/pages), select **Deploy from a branch**, choose **main** and **/docs**, then save.
3. [Verify ownership of the domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages) in the KubiqIO organization. In the repository’s Pages settings, confirm **Custom domain** is `clortho.com` before pointing DNS at GitHub. The checked-in `docs/CNAME` records the hostname.
4. Set these DNS records for `clortho.com`. Preserve unrelated records such as mail and verification entries.

   | Host | Type | Target |
   | --- | --- | --- |
   | @ | A | 185.199.108.153 |
   | @ | A | 185.199.109.153 |
   | @ | A | 185.199.110.153 |
   | @ | A | 185.199.111.153 |
   | www | CNAME | kubiqio.github.io |

5. Once GitHub has verified DNS and issued the certificate, enable **Enforce HTTPS**. Check that `https://www.clortho.com/` redirects to `https://clortho.com/`.

Future pushes to `main` publish automatically. See GitHub’s [publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) and [custom domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) guides.

## Assets

Inter and JetBrains Mono ship with their SIL Open Font Licenses in `docs/assets/fonts/`. The social card is `docs/assets/social.png` (1200 × 630).

<details>
<summary>Illustration prompt for <code>docs/assets/license-server.webp</code></summary>

Generated with the built-in image generation tool and encoded as WebP.

A standalone illustration of software licensing in the style of a beautiful Swiss industrial technical manual. Draw an iconic precision isometric technical illustration of a single large vermilion orange (#ff571b) house key floating in front of a compact stack of THREE white rectangular computer servers with one large centered black keyhole in the front. Isolated on pure white. Only the illustration. Landscape 4:3 composition.
The key extends diagonally from bottom left up to the center, its tip pointing up-right towards the keyhole. It dominates the lower left half of the drawing, with a wide faceted octagonal bow, a clean round perforation for a keyring, beveled rims, grooves and notched blade. Orange broad side visible. A short gap with a dashed guide line connects the key to the servers. The elegant isometric server stack floats in the upper right portion. 3 slim neatly stacked rounded square identical server units with narrow white spaces between them, machined corner bevels, vent slots and tiny vivid orange LED indicators in a row. Large simple classic keyhole on the middle unit.
Very crisp black line art on white, parallel engraved ink hatching, stippled ink halftone shading, with bold flat orange ink as the ONLY colour. Two ink screen print. Some delicate gray drafting details around the objects like a patent illustration: very fine construction lines, light alignment crosses and a few dashed isometric projection guides. Hatching gives convincing depth, plenty of white surfaces. Premium editorial illustration, precise proportions. Center the entire assembly using the full width with narrow clean margins, all parts visible.
No text, numbers or lettering, no branding. No shadows on the ground. No gray background, no border, no paper texture, no gradients. No photorealism or render.

</details>
