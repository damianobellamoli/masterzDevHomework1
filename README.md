# Homework 1 - MyToken

Token ERC20 con blacklist, sviluppato con Truffle.

## Installazione

```bash
npm install
```

## Test

Servono due terminali. Nel primo avviare ganache:

```bash
npm run ganache
```

Nel secondo:

```bash
npm test
```

## Compilazione e deploy

```bash
npm run compile
npx truffle migrate --network development
```

(Ganache deve essere avviato anche per il deploy)
