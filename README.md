# Citadel Light Studio for Home Assistant

**Modular preview for personal use** · [Start here](START-HERE.html) · [Set up your bulbs and rooms](GUIDE.md) · [Installation](#install-only-what-you-want)

Pick bulbs you already control in Home Assistant, arrange them by room and floor, then try one of 18 built-in looks. Light Studio runs inside your dashboard in the Home Assistant companion app or a browser. There’s no separate Android app to install.

**Try the preview offline.** On GitHub, choose **Code → Download ZIP** on this branch. Extract the whole folder, then open [START-HERE.html](START-HERE.html) locally. In the [interactive demo](demo.html), choose **Edit layout** to move a lamp or try **Aurora Ring** in the Gallery. The six simulated bulbs cannot control your devices. Reload to reset the demo.

**Prefer the stable public beta?** [Download v0.1.0-beta.1](https://github.com/neilsbrooks/citadel-light-studio/releases/download/v0.1.0-beta.1/citadel-light-studio.zip) and follow its bundled README. The visual editor, floor plan and custom looks described here belong to the preview.

<img src="preview.png" alt="Offline demo with the Aurora Ring scene, four colored lamp controls and a palette gallery" width="580">

## Install only what you want

The **card** adds the room editor, optional floor plan and lighting controls. The optional **theme** changes Home Assistant colors in dark and light mode. Install either or both. The card uses your existing Home Assistant session and controls only the lights you choose.

1. Back up your Home Assistant configuration. Locate the directory containing `configuration.yaml`. Home Assistant OS users can copy the two files using their usual file editor or network share.
2. Copy the files below, creating the destination folders as needed. Keep configuration and backups outside `www`. Home Assistant serves files in that directory as static assets.
3. Register the card and enable the theme using the steps below. Skip the section for any component you did not copy.

| Kit file | Destination under the configuration directory |
| --- | --- |
| `dist/citadel-light-studio.js` | `www/citadel-light-studio/citadel-light-studio.js` |
| `themes/citadel-light-studio.yaml` | `themes/citadel-light-studio.yaml` |

**Optional installer.** With Python 3.10+ and a writable local config folder, run these commands from the extracted kit. Adjust `/config` for your system. The first prints the plan. The second copies both assets, saving replaced files under `.citadel-light-studio-backups`. Neither edits your YAML, adds a resource, restarts Home Assistant or changes a light.

```sh
python3 install.py --config /config
python3 install.py --config /config --apply
```

### Register the card

If you just created `www`, restart Home Assistant. Enable **Advanced mode** in your profile if necessary. In **Settings → Dashboards → ⋮ → Resources**, add this URL once as a **JavaScript module**. If your resources are managed in YAML, add the same URL with type `module` to your existing resources list.

```text
/local/citadel-light-studio/citadel-light-studio.js
```

Reload the dashboard. If you already registered the module, refresh the existing resource with a new version query instead of adding a duplicate.

### Choose your first bulb

1. Check that you can switch the bulb on and off in Home Assistant. If the picker is empty, connect the bulb in Home Assistant first and reopen the editor.
2. Edit your dashboard and choose **Add card → Citadel Light Studio (custom)**. No bulb is selected by default.
3. Enter a **Room name**. Under **Choose a light**, pick one individual bulb by name and choose **Add light**. You don’t need to type an entity ID.
4. Choose **Apply layout**, then **Save** in Home Assistant. Editing the layout sends no commands to your bulbs.

**Color, Brightness and looks can turn lights on immediately.** Select one lamp first. Check the result in the room before trying **All rooms**. Some bulbs report a change before it takes effect.

To expand your layout, use **+ Room**, set **Room type** and **Floor**, then drag the rooms and lamp pins into place. With a keyboard, focus a room or pin and use the arrow keys to move it. **Shift + arrow keys** resizes a room. Enable **Show floor plan** for a collapsible map. Choose **Apply layout**, then **Save**. See the [customization guide](GUIDE.md) for card colors, custom looks and rollback.

### Optional manual YAML

Choose **Add card → Manual** and replace `light.sample_a` with an individual light from **Developer Tools → States**. Keep groups separate from their members.

```yaml
type: custom:citadel-light-studio
rooms:
  - name: Gallery
    entities:
      - light.sample_a
```

### Enable the theme

If you already merge named theme files from `themes`, run the action `frontend.reload_themes`. Otherwise merge the following into your existing configuration. Keep a single `frontend` section. Preserve any existing theme setup, check configuration and restart Home Assistant if you changed the include.

```yaml
frontend:
  themes: !include_dir_merge_named themes
```

Choose **Citadel Light Studio** in your user profile. The illustration stays dark in either mode.

## In the room

- **Targets.** Select a lamp by its pin or its name in the list. Add lights in the order you want them to play. Moving a pin changes its location. **All rooms** removes duplicate entity IDs. Missing or unavailable lights are skipped.
- **Looks.** Four sunset stills, four themes, five modes and five motions. Standard looks share one color. Citadel Glass and Motion distribute colors by position. Color looks require compatible lights. Dimmable white bulbs can still use the brightness slider.
- **Motion.** Choose Speed 1×, 2× or 4×. The shortest interval is two seconds after a batch finishes. Changing speed restarts active motion. Prefer 1× for cloud devices. Stop, change targets or hide the tab to end playback. Already issued calls may finish. Avoid running overlapping controls on different dashboards.
- **Single lamp.** Revert restores the reported static color and brightness where supported, or switches an originally off lamp back off. Done keeps the current result. Changing selection discards the snapshot. Effects and automations cannot be reconstructed from a color reading.

## Recovery and scope

If the card is missing, check the module path, hard refresh, and make sure the browser received JavaScript. After an upgrade, update the existing resource URL with a version query and refresh. To remove, stop motion, remove the card and its resource, switch to your previous theme and restore any files replaced by the installer. Remove only the assets and configuration entries you added.

Home Assistant handles hardware discovery, device connections and state reports. Light Studio reads existing light entities and sends commands through Home Assistant. It has no direct hardware integration or background scheduler. The included tests simulate states and service calls. Verify behavior on your own bulbs, especially for color support and motion.

## Source

For personal customization, start with the [card configuration](GUIDE.md) before editing source. The supplied module is ready to install. After changing source, run `python3 build.py` to regenerate `dist/citadel-light-studio.js`.

| Feature | Files under `src/` |
| --- | --- |
| Built-in looks, custom colors and validation | `looks.js`, `custom.js` |
| Room types, artwork and lamp positions | `spaces.js`, `art.js`, `layout.js` |
| Visual editor and floor plan | `designer.js`, `designer.css` |
| Playback, dashboard controls and styling | `engine.js`, `card.js`, `skin.css` |

```sh
python3 -m unittest discover -s tests
node --test tests/engine.test.mjs tests/looks.test.mjs tests/custom.test.mjs tests/layout.test.mjs tests/spaces.test.mjs
node tests/card.mjs
node tests/designer.mjs
```

Browser tests require local Playwright and Chromium. Use Node 22.12+ for the JavaScript tests.

## Personal use

The [personal self-hosting terms](terms.txt) allow installation and use on infrastructure you control, plus private backups. Redistribution and resale of the software or original artwork are prohibited. Product names, logos and original artwork remain reserved. Third-party components keep their respective licenses.
