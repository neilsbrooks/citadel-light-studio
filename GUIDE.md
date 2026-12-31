# Customize Citadel Light Studio for Home Assistant

Use your own bulbs in the **Home Assistant companion app** or in a web browser. Citadel Light Studio runs as a Home Assistant dashboard card. There’s no separate Android app to install. This personal-use preview is separate from the current public beta and keeps all 18 built-in looks.

## Add your first light

First, make sure you can control the bulb in Home Assistant. Back up your dashboard YAML and existing card file. Follow the [README installation steps](README.md#install-only-what-you-want) through [card registration](README.md#register-the-card) using this preview’s module. If you already registered the card, update the existing resource and refresh the dashboard. The theme is optional.

1. Edit your dashboard and choose **Add card → Citadel Light Studio (custom)**.
2. Enter a **Room name**. The card starts with no light selected.
3. Open **Choose a light** and select one individual bulb already in Home Assistant. You can pick it by name without typing an entity ID.
4. Choose **Add light**, then **Apply layout**.
5. Choose **Save** in Home Assistant. Reopen the dashboard to check the room and bulb.

**Choosing a look or changing color or brightness can turn on real lights immediately.** Check the selected lamp before trying a look. Use a color-capable bulb for the full palette.

## Arrange rooms and lamps

Open the card’s visual editor. Editing the layout sends no commands to your lights.

- Choose **+ Room** to add another space. Set **Room type** and enter a **Floor** name. Use the same floor name for rooms on one level.
- Drag a room or lamp pin into position. With a keyboard, focus the room or pin and press the arrow keys to move it. Use **Shift + arrow keys** on a room to resize it.
- **Tap only.** Tap a pin, or open **Position a light** and choose its number. The arrows move it in 1% steps. For a room use **Room position & size**. The W buttons adjust width and the H buttons adjust height. The editor shows the percentages and announces changes to screen readers.
- If rooms overlap, use **Arrange this floor** to line them up on a grid. This moves every room on the selected floor. **Reset edits** returns to the last applied layout.
- Turn on **Show floor plan** if you want a collapsible **Floor plan** on the dashboard. Leave it off for the usual room view.
- Choose **Apply layout**, then **Save** in Home Assistant.

## Try a layout offline

Open [the offline demo](demo.html) from the extracted preview folder. Choose **Edit layout**, select a room, then change its floor and room type. Resize the room and place each lamp where you want it. Choose **Apply layout** to inspect the result.

The demo uses disposable simulated lights. It cannot reach your devices. Reload the page to start over.

## Transfer a room template

1. In the demo’s **Edit layout** view or the card’s visual editor, use generic names such as **Ground** and **Study**. Choose **Room templates → Save template** to download `citadel-rooms.json`. It contains only room and floor names, room types, room rectangles and pin positions in placement order. Device IDs stay out of the file. Each template supports up to 100 rooms and 64 lights per room.
2. In the destination editor, choose **Room templates → Open template** and select the file. This replaces only the unsaved draft. In each room, use **Choose a light → Add light** to assign your existing bulbs to the numbered positions in order. The offline demo supplies simulated lights automatically.
3. Editing the draft sends no commands to devices. Choose **Reset edits** to cancel before applying. To keep the layout, choose **Apply layout**, then **Save** in Home Assistant.

## Optional YAML for a custom look and card colors

In a manual dashboard card, paste this example. Replace **both** occurrences of `light.sample_a` with the same individual color light from **Developer Tools → States**.

```yaml
type: custom:citadel-light-studio
show_plan: true
rooms:
  - name: Patio
    entities: [light.sample_a]
    layout:
      floor: Ground
      type: patio
      x: 5
      y: 5
      w: 48
      h: 50
      pins:
        light.sample_a: [30, 45]
appearance:
  mint: "#72E6BF"
custom_looks:
  - name: Peach Lantern
    colors: ["#FFB380", "#F38782", "#BF91FF", "#85D3FF"]
    brightness: 35
    seconds: 0
```

Save the card. With `show_plan: true`, you can expand **Floor plan** on the dashboard. **Peach Lantern** appears alongside the built-in looks.

- **Room position.** Each room can have its own `layout`. Use the same `floor` label for rooms on one level. The room starts `x` percent from the left and `y` percent from the top of the floor. Width `w` and height `h` must each be at least 12%. Keep the entire room within the floor.
- **Lamp position.** Each pin uses percentages inside its room. The example places the lamp 30% from the left and 45% from the top. Use a separate pin for each light you want to place.
- **Card colors.** Under `appearance`, choose accents (`mint`, `lilac`), backgrounds (`night`, `surface`), text (`ink`, `dim`) or dividers (`line`). Quote each six-digit hex color so YAML keeps the `#`. Check that labels and focus outlines stay readable against both backgrounds.
- **Lamp colors.** Give each entry in `custom_looks` a unique plain-text name, four quoted six-digit hex colors and a whole-number brightness from 1 to 100. With `seconds: 0`, the lamp holds the first color. Set `seconds` to a whole number from 8 to 3600 to cycle through the four colors. Choose **Stop** to end motion.

## Undo changes

Stop motion first. To hide the plan, turn off **Show floor plan**, choose **Apply layout** and save. To reset the YAML example, remove `layout` from each room and remove `show_plan`, `appearance` and `custom_looks` from the card, then save. To return to the public beta, restore the previous card file, resource URL and dashboard YAML, then refresh the dashboard. Restore any changed lamp settings separately.
