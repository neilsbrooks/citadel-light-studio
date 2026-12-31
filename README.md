# Citadel Light Studio

**Home Assistant • Personal beta 0.1.0**

Turn an existing Home Assistant dashboard into a room you can touch. Pick a light in the illustration, change its color, then **Revert** to the reading you started with. Try **Aurora Ring** on four color bulbs arranged clockwise.

**Try it offline.** Extract the entire kit and open [demo.html](demo.html) in a browser. All six sample lights run in memory. No Home Assistant account, connection or installation is required for the preview.

[Download the beta kit](https://github.com/neilsbrooks/citadel-light-studio/releases/download/v0.1.0-beta.1/citadel-light-studio.zip) · [Installation](#install-only-what-you-want)

<img src="preview.png" alt="Offline demo with the Aurora Ring scene, four colored lamp controls and a palette gallery" width="580">

## Install only what you want

The **theme** changes Home Assistant colors in dark and light mode. The **card** adds the interactive room, lamp controls and 18 looks. Each works independently. The card uses your Home Assistant session and the lights you explicitly list. It needs no companion server, vendor account or extra key.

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

Reload your browser. Edit a dashboard and choose **Add card → Manual**. Paste the example below. Replace every sample with a real individual `light.` entity from **Developer Tools → States**. Start with one lamp. Do not combine a group entity with its individual members.

```yaml
type: custom:citadel-light-studio
rooms:
  - name: Gallery
    entities:
      - light.sample_a
      - light.sample_b
      - light.sample_c
      - light.sample_d
  - name: Study
    entities:
      - light.sample_e
```

Select a room or a lamp first. Selection is silent. **Color, Brightness and looks act on your lights immediately and can turn them on.** Test a single lamp before choosing All rooms. State updates come from Home Assistant. For hardware that reports changes optimistically, verify the output in the room.

### Enable the theme

If you already merge named theme files from `themes`, run the action `frontend.reload_themes`. Otherwise merge the following into your existing configuration. Keep a single `frontend` section. Preserve any existing theme setup, check configuration and restart Home Assistant if you changed the include.

```yaml
frontend:
  themes: !include_dir_merge_named themes
```

Choose **Citadel Light Studio** in your user profile. The illustration stays dark in either mode.

## In the room

- **Targets.** Each configured room follows list order. All rooms removes repeated entity IDs. Up to eight picture markers are shown. Every configured lamp appears in the list. Missing or unavailable entities are skipped.
- **Looks.** Four sunset stills, four themes, five modes and five motions. Standard looks share one color. Citadel Glass and Motion distribute colors by position. Color looks require compatible lights. Dimmable white bulbs can still use the brightness slider.
- **Motion.** Choose Speed 1×, 2× or 4×. The shortest interval is two seconds after a batch finishes. Changing speed restarts active motion. Prefer 1× for cloud devices. Stop, change targets or hide the tab to end playback. Already issued calls may finish. Avoid running overlapping controls on different dashboards.
- **Single lamp.** Revert restores the reported static color and brightness where supported, or switches an originally off lamp back off. Done keeps the current result. Changing selection discards the snapshot. Effects and automations cannot be reconstructed from a color reading.

## Recovery and scope

If the card is missing, check the module path, hard refresh, and make sure the browser received JavaScript. After an upgrade, update the existing resource URL with a version query and refresh. To remove, stop motion, remove the card and its resource, switch to your previous theme and restore any files replaced by the installer. Remove only the assets and configuration entries you added.

This is a portable frontend beta. It has no hardware discovery, private controller, floor plan editor or background scheduler. Room and floor plan builders are future work. Tested using simulated Home Assistant states and service calls. Hardware, vendor quotas and Home Assistant releases vary.

## Source

Edit the palettes in `src/looks.js`, appearance in `src/skin.css` or `src/art.js`, playback in `src/engine.js` and interactions in `src/card.js`. Run `python3 build.py` to regenerate the single module. No build is required to install the supplied files.

```sh
python3 -m unittest discover -s tests
node --test tests/engine.test.mjs tests/looks.test.mjs
node tests/card.mjs
```

Browser tests require local Playwright and Chromium. Use Node 22.12+ for the JavaScript tests. [Personal self-hosting terms](terms.txt) apply.
