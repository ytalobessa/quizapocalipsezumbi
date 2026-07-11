# ☣ Quem seria seu parceiro no apocalipse zumbi?

Quiz divertido pro grupo: responda 15 perguntas de sobrevivência e descubra
qual amigo seria seu parceiro ideal no apocalipse zumbi, com % de compatibilidade.

Feito com **Vite + React + TypeScript + Tailwind CSS**. Roda 100% no front-end
(sem backend, sem banco, sem localStorage).

## Como rodar

```bash
npm install
npm run dev
```

Abra o endereço que o Vite mostrar (normalmente `http://localhost:5173`).

Para gerar a versão de produção:

```bash
npm run build    # gera a pasta dist/
npm run preview  # testa o build localmente
```

## Estrutura

- `src/App.tsx` — componente principal (telas de intro, quiz e resultado)
- `src/data.ts` — as 17 pessoas do grupo e as 15 perguntas
- `src/matching.ts` — vetor de traços, similaridade de cosseno e % de compatibilidade

Pra adicionar foto de alguém no resultado, coloque a imagem em `public/` e
preencha o campo `img` da pessoa em `src/data.ts` (ex.: `img: '/fotos/vitor.jpg'`).

## Deploy

### Vercel

1. Suba o repositório pro GitHub.
2. Em [vercel.com](https://vercel.com), clique em **Add New → Project** e importe o repo.
3. A Vercel detecta Vite sozinha (build `npm run build`, output `dist`). Só clicar em **Deploy**.

### Netlify

1. Em [netlify.com](https://netlify.com), **Add new site → Import an existing project**.
2. Escolha o repo e confirme: build command `npm run build`, publish directory `dist`.
3. **Deploy** e pronto — o surto está no ar. ☣
