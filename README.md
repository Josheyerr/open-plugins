<p align="center">
  <img src="assets/banner.svg" width="100%" alt="Open Plugins: a Minecraft-style inventory with slots for plugins">
</p>

<p align="center">
  <b>Open Minecraft server plugins, one slot at a time.</b><br>
  Source, jar and docs for each plugin, together in one folder.
</p>

<p align="center">
  <a href="https://papermc.io"><img src="https://img.shields.io/badge/for-Paper%20%2F%20Spigot-3f6fb0?style=flat-square" alt="For Paper and Spigot"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-4d9a3c?style=flat-square" alt="MIT license"></a>
  <a href="CONTRIBUTING.md"><img src="https://img.shields.io/badge/slots-open-e8b92e?style=flat-square" alt="Slots open"></a>
</p>

<p align="center">
  <a href="#the-inventory">Inventory</a> ·
  <a href="#install-a-plugin">Install</a> ·
  <a href="#fill-a-slot">Fill a slot</a> ·
  <a href="#whats-in-a-slot">What's in a slot</a>
</p>

## The inventory

<!-- catalog:start -->
| | Category | Plugin | What it does | Minecraft | Status |
| :-: | --- | --- | --- | --- | --- |
| <img src="assets/admin.svg" width="40" alt=""> | **Admin** | [Empty slot](plugins/admin/your-plugin) | Waiting for a plugin | – | – |
| <img src="assets/economy.svg" width="40" alt=""> | **Economy** | [Empty slot](plugins/economy/your-plugin) | Waiting for a plugin | – | – |
| <img src="assets/gameplay.svg" width="40" alt=""> | **Gameplay** | [Empty slot](plugins/gameplay/your-plugin) | Waiting for a plugin | – | – |
| <img src="assets/chat.svg" width="40" alt=""> | **Chat** | [Empty slot](plugins/chat/your-plugin) | Waiting for a plugin | – | – |
| <img src="assets/world.svg" width="40" alt=""> | **World** | [Empty slot](plugins/world/your-plugin) | Waiting for a plugin | – | – |
| <img src="assets/utility.svg" width="40" alt=""> | **Utility** | [Empty slot](plugins/utility/your-plugin) | Waiting for a plugin | – | – |
<!-- catalog:end -->

## Install a plugin

1. Open a plugin from the table and check that it supports your Minecraft version.
2. Download the file from its `jar/` folder.
3. Put it in your server's `plugins/` folder and restart.

## Fill a slot

1. Rename a `your-plugin` folder, such as `plugins/economy/your-plugin`, to your plugin's name.
2. Add your code to `source/` and your built file to `jar/`.
3. Fill in `plugin.json`, and change `status` from `placeholder` to `beta` or `stable`.
4. Refresh the table above:

   ```sh
   node scripts/catalog.mjs
   ```

Slot already taken? Copy [`template/`](template/) into any category to make another. The full guide is in [CONTRIBUTING.md](CONTRIBUTING.md).

## What's in a slot

```text
plugins/economy/your-plugin/
├── README.md      commands, permissions and config
├── plugin.json    name, version and status for the table
├── source/        the code
└── jar/           the file servers install
```

<details>
<summary><b>What kind of plugin goes where?</b></summary>
<br>

| Category | Good fits |
| --- | --- |
| **Admin** | Moderation, permissions, logging, staff tools |
| **Economy** | Shops, currencies, auctions, jobs |
| **Gameplay** | Combat, minigames, custom items, quests |
| **Chat** | Formatting, channels, private messages, Discord links |
| **World** | Generation, protection, regions, building tools |
| **Utility** | Homes, warps, performance, libraries |

Need another category? Add a folder to `plugins/` and it appears in the table. An `assets/<category>.svg` file gives it an icon.

</details>

## License

This repository is [MIT licensed](LICENSE). A plugin that lists a different license in its `plugin.json` keeps that license.

Only add plugins you wrote or are allowed to share.
