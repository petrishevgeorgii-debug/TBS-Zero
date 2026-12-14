[**English**](README.md) · [Русский](README.ru.md)　／　[Website](https://petrishevgeorgii-debug.github.io/TBS-Zero/) · [Credits](CREDITS.md) · [Checksums](SHA256SUMS)

# The Broken Script 0.0.0 (Unofficial)

[![The Broken End stands in front of a fractured sun. It’s still there.](media/poster.png)](media/poster.png)

**0.9 Beta**　·　Planned for **29 December 2026**　·　Single-player horror for Minecraft Java

[**Download 0.9 Beta**](https://github.com/petrishevgeorgii-debug/TBS-Zero/releases/download/v0.9.0-beta/TBS-Zero-0.9-Beta.zip) · [Trailer](https://github.com/petrishevgeorgii-debug/TBS-Zero/releases/download/v0.9.0-beta/TBS-Zero-0.9-Beta-Official-Trailer.mp4) · [Offline wiki · RU](https://github.com/petrishevgeorgii-debug/TBS-Zero/releases/download/v0.9.0-beta/TBS-Zero-0.9-Beta-wiki.zip) · [All release files](https://github.com/petrishevgeorgii-debug/TBS-Zero/releases/tag/v0.9.0-beta)

```text
18:07:00  west_0 left the game
18:07:01  west_0 took a step
```

Someone found an old build of The Broken Script under a video of a half-finished house. The filename was `thebrokenscript-0.0.0.jar`. The uploader had the same username as the person who found it.

**The Broken Script 0.0.0** is an independent fan project by **konnor8893**. The infected build is part of the story. Start a fresh world and play normally. When Null joins, remember where you left the door.

## Your first night

* **Keep an eye on the sky.** The sun has 15 stages and the moon has eight phases. Each has its own omen. A change in the sky shifts which encounters can happen next.
* **Read the creature.** Observe freezes when you watch its body. In *Blind Spot*, staring at Circuit gives The Broken End a chance to move. The river won’t save you. Pursuers can lay a temporary cobblestone path over the water.
* **Follow the clues.** Search 33 structures and find the entrances to 12 hidden dimensions. The journal keeps your discoveries after death.
* **Take your time.** At the default pace, random events leave 100–180 seconds of quiet play between them. Your own actions, Null’s arrival and certain locations can interrupt that silence.

| [![Circuit and The Broken End in a clearing](media/pair.png)](media/pair.png) | [![A figure at the end of a torchlit railway](media/rail.png)](media/rail.png) |
|:---:|:---:|
| Blind Spot | The end of the line |
| [![Looking down into an inverted room](media/other-side.png)](media/other-side.png) | [![Integrity beyond two redstone torches](media/integrity.png)](media/integrity.png) |
| The other side | Integrity |

## Installation

1. Create a separate **Minecraft Java 1.21.1** instance with **NeoForge 21.1.262** and **Java 21**. The 1.7.10 title is cosmetic. A local 1.7.10 installation in Prism Launcher enables the legacy font and textures.
2. Place `TBS-Zero-0.9.0-beta.jar` in the instance’s `mods` folder. If you have the release ZIP, extract the JAR first. The original TBS is unnecessary. Keep `the_sun.txt` in a different instance because it uses the same mod ID.
3. For the tested sound and rendering setup, see [the add-on manifest](addons.json) for GeckoLib **4.9.6**, Sound Physics Remastered **1.5.5** and Veil **4.5.2**. Their files are separate.
4. Create a **new single-player world**. Press **F8** to open the mod menu. Some menu labels and the offline wiki are in Russian. Extract the wiki into a `wiki` subfolder beside the release guide and open `wiki/index.html`.

> [!WARNING]
> Expect sudden loud sounds, flashes, jump scares and simulated system errors. The infection and file encryption happen on screen inside Minecraft. Some encounters place blocks or signs, cause damage or end your session after saving. One can lock that world for five minutes. You can lift the lock on the reconnect screen. Turn off **Разрыв мира** under **F8 → Режим → Настройки → Ивенты** to disable forced exits.

## Sandbox

**F8 → Дневник** opens the journal for all **32 creatures**. **Встречи** opens the encounter menu. Try *Blind Spot* under **Новое**, or open **Random Events** for 91 of the 191 catalogued events. Hover over a button for conditions. A manual trigger enables the sandbox.

**Остановить всё** stops the scene. **Режим → Выживание** restores natural events. Sandbox play can still kill a Survival character. For practice, select **Режим → Перекл. урон** before starting. Placed blocks, items and changes to the sky can persist.

<details>
<summary><strong>Spoilers · How to survive Blind Spot and call Integrity</strong></summary>

Keep your crosshair between Circuit and The Broken End. Back up six blocks from where you started. Listen for a string snapping. Looking at either face starts a chase.

To call Integrity in Survival, wait until Null has joined and night has fallen in the Overworld. Leave the sandbox and finish any current encounter. Set a jukebox between two note blocks at the same height, leaving a one-block gap on each side.

```text
[note block] [air] [jukebox] [air] [note block]
```

Insert disc **11** and right-click both note blocks within nine seconds. Stay within 12 blocks for eleven beats. Have **level 10**, an iron sword or better and a full set of iron, diamond or netherite armor. **Crouch before making eye contact.** Standing triggers a chase. Winning all three phases in Survival starts Eternal Night.

To rehearse without changing the ending, open **F8 → Встречи → Integrity → Набор для боя → Все три фазы** and look at the mask.

</details>

## Credits

**konnor8893** developed the concept, directed the art and playtested this branch. [Writers of the Script](https://github.com/Writers-of-the-Script) and **wendigodrip** created [the original mod](https://modrinth.com/mod/the-broken-script). **Mark101** inspired the project’s visual direction. This project is independent of that team and of Mojang Studios and Microsoft.

[Full credits, reference artists, music, tools and attribution notes](CREDITS.md) · [Original TBS Wiki](https://thebrokenscript.wiki.gg/wiki/The_Broken_Script_Wiki)

*It’s still there.*
