# Adding a plugin

1. Pick a category folder in [`plugins/`](plugins/).
2. Rename its `your-plugin` folder, or copy [`template/`](template/) if the placeholder is taken. Use lowercase words joined by hyphens, like `simple-homes`.
3. Put the code in `source/` and the finished jar in `jar/`.
4. Fill in `plugin.json` and change `status` to `beta` or `stable`.
5. Rewrite the plugin's `README.md`.
6. Run `node scripts/catalog.mjs` to update the table in the main README.

## What belongs here

Plugins you wrote, or plugins whose license allows redistribution. Keep the original license file and author credit with anything you did not write. Paid, cracked or leaked plugins are not accepted.

## `plugin.json`

| Field | Value |
| --- | --- |
| `name` | Display name |
| `status` | `placeholder`, `beta` or `stable` |
| `summary` | One line, shown in the catalog |
| `version` | Plugin version, such as `1.0.0` |
| `minecraft` | Supported versions, such as `1.21.x` |
| `license` | License name, such as `MIT` |
| `author` | Who made it |
