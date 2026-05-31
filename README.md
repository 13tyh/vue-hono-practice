# Vue 3 + Hono 写経練習

完成品を作るためではなく、コメントを読みながら自分でコードを書けるようになるための練習用です。

## 起動

```bash
pnpm install
pnpm dev
```

`pnpm` が見つからない場合:

```bash
corepack pnpm install
corepack pnpm dev
```

- Vue: http://127.0.0.1:5173
- API: http://127.0.0.1:8787/api/hello
- OpenAPI JSON: http://127.0.0.1:8787/doc
- Swagger UI: http://127.0.0.1:8787/ui

## まず読む場所

1. `api/schemas/hello.ts`
   - APIで返すJSONの形を書きます。
   - `z.object` を見ます。

2. `api/routes/hello.ts`
   - APIのURLと処理を書きます。
   - `createRoute` と `helloRouter.openapi` を見ます。

3. `api/server.ts`
   - ルーターをまとめます。
   - `app.route('/api', helloRouter)` を見ます。

4. `src/App.vue`
   - Vueの画面側です。
   - `ref`、`fetch`、`onMounted` を見ます。

## 練習の順番

1. `api/schemas/hello.ts` のコメントを読む
2. `api/routes/hello.ts` のコメントを読む
3. `api/server.ts` のコメントを読む
3. `Hello from Hono!` の文字を変える
4. `HelloSchema` に `count` を追加する
5. `/api/profile` を自分で追加する

## API側のファイル分割

```text
api/
  server.ts          サーバー起動、ルーター登録
  db/
    prisma.ts        Prisma Client
  schemas/
    hello.ts         レスポンスやリクエストの形
  routes/
    hello.ts         URLと実際の処理

prisma/
  schema.prisma      DBのテーブル定義
  seed.ts            初期データ
```

## 困ったとき

`docs/cheatsheet.md` を見てください。

## 追加ドキュメント

- `docs/skills.md`: 身につけるスキル表
- `docs/rules.md`: 実装ルール
- `docs/spec.html`: 仕様書HTML
