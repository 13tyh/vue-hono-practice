# 実装ルール

迷ったらこのルールに従います。

## ファイル分割

- APIのデータ定義は `api/schemas`
- APIの処理は `api/routes`
- Prisma Clientは `api/db/prisma.ts`
- DB定義は `prisma/schema.prisma`
- Vue側の型は `src/types`
- Vue側のAPI呼び出しは `src/api`
- Vueコンポーネントは `src/components`
- 画面全体は `src/views`

## API側

- 先にschemaを書く
- 次にrouteを書く
- 最後にserverへ登録する
- request bodyは `c.req.valid('json')`
- paramsは `c.req.valid('param')`
- queryは `c.req.valid('query')`
- 見つからない時は404を返す
- DB操作はPrismaに任せる

## DB側

- テーブルを増やす時は `schema.prisma` から始める
- model名は単数形にする
- `createdAt` と `updatedAt` をできるだけ入れる
- 外部キーは `categoryId` のように書く
- リレーション名は分かりやすく書く

## Vue側

- 画面の状態は `ref` で持つ
- API呼び出しはコンポーネントに直接書きすぎない
- `src/api` の関数を呼ぶ
- 子コンポーネントはpropsで受け取る
- 子から親へはemitで伝える
- フォーム入力は `v-model`
- 一覧表示は `v-for`

## 命名

- 一覧取得: `fetchMemos`
- 1件取得: `fetchMemo`
- 作成: `createMemo`
- 更新: `updateMemo`
- 削除: `deleteMemo`
- イベント処理: `handleCreate` のように `handle` から始める

## 進め方

1. コメントを読む
2. 1ファイルだけ書く
3. 型チェックする
4. ブラウザで確認する
5. 次のファイルへ進む
