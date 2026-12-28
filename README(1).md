# Sombras de Sakura (Skura)

Jogo 3D de ação no estilo soulslike, no Japão feudal, para navegador e celular (Three.js r128).

## Como executar
Abra o `index.html` no Google Chrome. Precisa de internet para carregar o Three.js e a fonte.

## Organização
| Pasta | Conteúdo |
|---|---|
| `Source/` | Códigos por função: Core, Player, Combat, Enemies, Bosses, Weapons, Inventory, Abilities, UI, Audio, Environment, Systems |
| `Assets/Audio/Music/` | Músicas (tema principal e chefes) |
| `Assets/Models/` | Dados dos modelos 3D por categoria |
| `Assets/Animations/` | Dados de animações |
| `Assets/Textures/` | Texturas |
| `Assets/UI/` | Ícones, HUD, capa e vídeo do menu |
| `Tools/build.py` | Monta o `index.html` |

Efeitos sonoros (golpes, vento etc.) e vozes são gerados pelo próprio código, por isso não há arquivos de SFX.

## Como alterar o jogo
1. Edite os arquivos em `Source/` ou `Assets/`.
2. Rode `python Tools/build.py`.
3. Envie o `index.html` novo junto com as alterações.

Não edite o `index.html` direto: ele é substituído a cada montagem.
Os números nos nomes dos códigos indicam a ordem de montagem. Os arquivos `.dat` têm um bloco de dados por linha; não reordene as linhas.

Nomes novos: `Music_Boss_Nome.mp3`, `UI_Icon_nome.png`, `Boss_Nome.js`.
