import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

const upstreamRelease =
  'https://github.com/alexta69/metube/releases/tag/2026.12.08'

export const current = VersionInfo.of({
  version: '2026.12.8:0',
  releaseNotes: {
    en_US: `- Updates MeTube to 2026.12.08, with yt-dlp 2026.12.6.
- Security: downloaded files such as SVG and XML open in a browser sandbox when served by MeTube.
- Security: the private-address guard now also runs during metadata extraction.
- A download into a folder no longer claims a finished file of the same name in the downloads root.
- A name prefix that already ends in a separator no longer gets an extra dot.

[Upstream release notes](${upstreamRelease})`,
    es_ES: `- Actualiza MeTube a 2026.12.08, con yt-dlp 2026.12.6.
- Seguridad: cuando MeTube sirve archivos descargados como SVG y XML, el navegador los abre en un entorno aislado.
- Seguridad: la protección contra direcciones privadas se aplica ahora también durante la extracción de metadatos.
- Una descarga en una carpeta ya no reclama un archivo terminado con el mismo nombre en la raíz de descargas.
- Un prefijo de nombre que ya termina en un separador ya no recibe un punto adicional.

[Notas de la versión de MeTube](${upstreamRelease})`,
    de_DE: `- Aktualisiert MeTube auf 2026.12.08, mit yt-dlp 2026.12.6.
- Sicherheit: Heruntergeladene Dateien wie SVG und XML werden beim Öffnen über MeTube in einer Browser-Sandbox angezeigt.
- Sicherheit: Der Schutz vor privaten Adressen greift jetzt auch beim Auslesen von Metadaten.
- Ein Download in einen Ordner beansprucht keine fertige Datei gleichen Namens im Download-Stammverzeichnis mehr.
- Ein Namenspräfix, das bereits auf ein Trennzeichen endet, erhält keinen zusätzlichen Punkt mehr.

[Versionshinweise von MeTube](${upstreamRelease})`,
    pl_PL: `- Aktualizuje MeTube do 2026.12.08, z yt-dlp 2026.12.6.
- Bezpieczeństwo: pobrane pliki, takie jak SVG i XML, otwierają się w piaskownicy przeglądarki, gdy udostępnia je MeTube.
- Bezpieczeństwo: ochrona przed adresami prywatnymi działa teraz także podczas pobierania metadanych.
- Pobieranie do folderu nie przejmuje już ukończonego pliku o tej samej nazwie w katalogu głównym pobranych plików.
- Prefiks nazwy, który już kończy się separatorem, nie dostaje już dodatkowej kropki.

[Informacje o wydaniu MeTube](${upstreamRelease})`,
    fr_FR: `- Met à jour MeTube vers 2026.12.08, avec yt-dlp 2026.12.6.
- Sécurité : lorsque MeTube sert des fichiers téléchargés comme les SVG et les XML, le navigateur les ouvre dans un bac à sable.
- Sécurité : la protection contre les adresses privées s'applique désormais aussi pendant l'extraction des métadonnées.
- Un téléchargement dans un dossier ne s'approprie plus un fichier terminé du même nom à la racine des téléchargements.
- Un préfixe de nom qui se termine déjà par un séparateur ne reçoit plus de point supplémentaire.

[Notes de version de MeTube](${upstreamRelease})`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
