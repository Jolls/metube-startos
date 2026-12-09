import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2026.12.8:0',
  releaseNotes: {
    en_US: `- Updates MeTube to 2026.12.08, with yt-dlp 2026.12.6.
- Security: downloaded files other than audio, video and images open sandboxed, so a file such as an SVG cannot run scripts on MeTube's origin.
- Security: every connection made while extracting a video's metadata is checked against the private-address guard, not only the first.
- A download into a folder no longer claims a finished file of the same name in the downloads root.
- A name prefix that already ends in a separator no longer gets an extra dot.`,
    es_ES: `- Actualiza MeTube a 2026.12.08, con yt-dlp 2026.12.6.
- Seguridad: los archivos descargados que no son audio, vídeo ni imágenes se abren en un entorno aislado, por lo que un archivo como un SVG no puede ejecutar scripts en el origen de MeTube.
- Seguridad: cada conexión que se hace al extraer los metadatos de un vídeo se comprueba contra la protección de direcciones privadas, no solo la primera.
- Una descarga en una carpeta ya no reclama un archivo terminado con el mismo nombre en la raíz de descargas.
- Un prefijo de nombre que ya termina en un separador ya no recibe un punto adicional.`,
    de_DE: `- Aktualisiert MeTube auf 2026.12.08, mit yt-dlp 2026.12.6.
- Sicherheit: Heruntergeladene Dateien, die weder Audio, Video noch Bilder sind, öffnen sich in einer Sandbox, sodass etwa eine SVG-Datei keine Skripte im Ursprung von MeTube ausführen kann.
- Sicherheit: Jede Verbindung, die beim Auslesen der Metadaten eines Videos aufgebaut wird, wird gegen den Schutz vor privaten Adressen geprüft, nicht nur die erste.
- Ein Download in einen Ordner beansprucht keine fertige Datei gleichen Namens im Download-Stammverzeichnis mehr.
- Ein Namenspräfix, das bereits auf ein Trennzeichen endet, erhält keinen zusätzlichen Punkt mehr.`,
    pl_PL: `- Aktualizuje MeTube do 2026.12.08, z yt-dlp 2026.12.6.
- Bezpieczeństwo: pobrane pliki inne niż audio, wideo i obrazy otwierają się w piaskownicy, więc plik taki jak SVG nie może uruchamiać skryptów w źródle MeTube.
- Bezpieczeństwo: każde połączenie nawiązywane podczas pobierania metadanych filmu jest sprawdzane przez ochronę przed adresami prywatnymi, nie tylko pierwsze.
- Pobieranie do folderu nie przejmuje już ukończonego pliku o tej samej nazwie w katalogu głównym pobranych plików.
- Prefiks nazwy, który już kończy się separatorem, nie dostaje już dodatkowej kropki.`,
    fr_FR: `- Met à jour MeTube vers 2026.12.08, avec yt-dlp 2026.12.6.
- Sécurité : les fichiers téléchargés autres que l'audio, la vidéo et les images s'ouvrent dans un bac à sable, si bien qu'un fichier comme un SVG ne peut pas exécuter de scripts sur l'origine de MeTube.
- Sécurité : chaque connexion établie lors de l'extraction des métadonnées d'une vidéo est vérifiée par la protection contre les adresses privées, pas seulement la première.
- Un téléchargement dans un dossier ne s'approprie plus un fichier terminé du même nom à la racine des téléchargements.
- Un préfixe de nom qui se termine déjà par un séparateur ne reçoit plus de point supplémentaire.`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
