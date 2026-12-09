# Updating MeTube

## Determining the upstream version

MeTube publishes date-based releases (`YYYY.MM.DD`) as Docker images under
[`alexta69/metube`](https://hub.docker.com/r/alexta69/metube/tags). Check the latest
release:

```bash
gh release view -R alexta69/metube --json tagName -q '.tagName'
```

(or browse the [Docker Hub tags](https://hub.docker.com/r/alexta69/metube/tags)).

## Applying the bump

1. Edit `startos/manifest/index.ts` — update the `IMAGE` build arg to the new tag, e.g.
   `alexta69/metube:2026.05.12`.
2. Edit `startos/versions/current.ts` — update the version string.
   **Note the format difference:** the Docker tag is zero-padded (`2026.05.12`) but the
   StartOS (ExVer) version drops leading zeros (`2026.5.12:0`).
