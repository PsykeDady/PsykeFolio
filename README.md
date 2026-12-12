# PsykeFolio

CV and Portfolio 

## Deploy

Il workflow `.github/workflows/deploy-surge.yml` compila e pubblica il sito su
https://psykefolio.surge.sh a ogni push su `main`. È possibile avviarlo anche
manualmente dalla scheda **Actions**, selezionando il branch `main`.

Prima del primo deploy, configura il secret `SURGE_TOKEN` in **Settings →
Secrets and variables → Actions** del repository GitHub, usando un token
generato con `npx surge@0.58.1 token` dall'account Surge che gestisce il dominio.
Se il token è già disponibile come secret dell'organizzazione, assicurati che
questo repository abbia accesso.


## TODO 
- legenda
- pannello superiore
