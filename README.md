# SillyTavern VN Image Panel

A small [SillyTavern](https://github.com/SillyTavern/SillyTavern) extension that shows the **latest image from the chat** in a fixed panel on the left side of the screen, like a visual novel sprite. No gallery, no clicks, no close button: when a new image appears in the chat, the panel updates by itself with a soft fade.

## Features
- Always shows the most recent image found in chat messages (avatars are ignored).
- Smooth cross-fade between images.
- The panel never blocks clicks and is hidden on narrow screens (phones).

## Installation
1. In SillyTavern open **Extensions → Install extension**.
2. Paste the repository link: `https://github.com/marten-mertan/sillytavern-vn-image-panel`
3. Reload the page.

### Manual install
1. Download the repository (Code → Download ZIP) and unzip it.
2. Open `SillyTavern/data/default-user/extensions/` (if you use another SillyTavern account, replace `default-user` with its folder name).
3. Create a folder named `sillytavern-vn-image-panel` there and copy the files into it, so that `manifest.json` is located directly at:
   `SillyTavern/data/default-user/extensions/sillytavern-vn-image-panel/manifest.json`
   (not inside a second nested folder).
4. Reload SillyTavern.

Alternatively, with Git installed, run this inside the `extensions` folder:

`git clone https://github.com/marten-mertan/sillytavern-vn-image-panel`

## Configuration
Edit these values in **User Settings → Custom CSS** (your changes survive extension updates):

```css
:root {
    --vn-width: 25vw !important;   /* panel width, default 33vw */
    --vn-fade: 500ms !important;   /* cross-fade duration */
}
```

To hide the copies of the images inside the chat itself (the class name may differ between SillyTavern versions):

```css
#chat .mes .mes_img_container { display: none; }
```

If the panel overlaps the chat, lower `--vn-width` or reduce the chat width in the interface settings.

## How it works
The extension watches the `#chat` element, finds the last `<img>` inside a message block (excluding avatars and buttons) and displays it in the panel. It does not generate images itself: use any method that puts images into chat messages, for example the built-in Image Generation extension.

## Known limitations
- Tested on SillyTavern 1.19.1. Chat markup can change between versions; please open an issue with your version if the panel stops showing images.
- Any image inside a message, including one embedded by a card or in message text, can be picked up.

## License
[MIT](LICENSE)
