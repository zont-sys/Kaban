# Звуки «Последней щепотки»

Файлы лежат в `Assets/Resources/KabanAudio/` и получаются через `Resources.Load<AudioClip>` один раз на клип.
В банке только моно PCM WAV, 48 000 Гц / 16 бит. Никаких загружаемых при игре сетевых аудиофайлов.

* **Kenney, Impact Sounds 1.0**, [официальный источник](https://kenney.nl/assets/impact-sounds), [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Официальный хост вернул 403; использована [побитная копия архива](https://github.com/Efe-Oral/2D-Adventure-Game/blob/main/kenney_impactsounds.zip) с вложенной лицензией от Kenney. SHA-256 `029d734af1582474edf3a694d1b0cebc97c1c152f2f39fa34d4c2bafc5de77f8` совпадает с [опубликованным дайджестом официального архива](https://github.com/Eelta/FreeClimb/blob/main/docs/AUDIO-LICENSE.md). Исходный текст лицензии сохранён как `Kenney-CC0.txt`.
* **TheKingOfGeeks360, Swine – Pig; Dinosaur-like Grunt**, [Freesound 842313](https://freesound.org/people/TheKingOfGeeks360/sounds/842313/), [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Публичная HQ-версия предпрослушивания: SHA-256 `29619c15600833a66d4b18f201c4df27b17e73ceafd035dc00459e558076cfb5`. Укорочена, слегка замедлена, отфильтрована и выровнена по амплитуде.
* **Room** — оригинальный тональный гул вентиляции, замкнутый шестисекундный цикл. Непрерывной шумовой составляющей нет.

## Состав и контроль уровня

| Файл WAV | Источник / обработка | Секунд | Peak | RMS |
|---|---|---:|---:|---:|
| Action | Audio/impactMetal_light_003.ogg | 0.180 | 0.245 | 0.0641 |
| Charge | Freesound 842313 / TheKingOfGeeks360 trim 0.025–0.55 s | 0.558 | 0.272 | 0.0725 |
| Clack | Audio/impactMetal_light_000.ogg | 0.160 | 0.183 | 0.0401 |
| Pickup | Audio/impactPlate_light_001.ogg | 0.200 | 0.206 | 0.0195 |
| Room | Original tonal ventilation, deterministic 6 s loop | 6.000 | 0.097 | 0.0488 |
| Scare | Freesound 842313 / TheKingOfGeeks360 trim 0.825–1.61 s + Audio/impactGeneric_light_002.ogg | 0.835 | 0.290 | 0.0697 |
| StairA | Audio/footstep_wood_000.ogg | 0.271 | 0.275 | 0.0263 |
| StairB | Audio/footstep_wood_002.ogg | 0.248 | 0.275 | 0.0320 |
| StepA | Audio/footstep_concrete_000.ogg | 0.103 | 0.235 | 0.0357 |
| StepB | Audio/footstep_concrete_002.ogg | 0.110 | 0.235 | 0.0333 |

Peak/RMS указаны до уровней микса, по шкале 0–1. У всех десяти WAV проверены формат, конечность сэмплов, отсутствие клиппинга и тихие границы. Измерение FFT с окном Ханна:
- Фон: RMS 0.1156 → 0.0488, доля энергии выше 1 кГц 6.485% → менее 0.01%, выше 2 кГц 3.346% → менее 0.01%.
- Бетонные шаги: доля выше 2 кГц 4.634% / 4.369% → 0.044% / 0.337%.
- Первый удар: пик 0.287 → 0.290; голос взят из реальной записи, а второй короткий щелчок — отдельный тихий клип, не длинное шипение.

Оценки получены из файлов, а не прослушиванием на акустике пользователя. Глобальная громкость/системный sink не изменяются. Выбранные выключатели игры и скримера по-прежнему сохраняются отдельно.
