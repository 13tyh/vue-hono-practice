# 作るアプリ: 学習メモアプリ

目的は、Vue 3 と Hono(OpenAPI)で小さなアプリを自分で完成させることです。
各ファイルの日本語コメントを上からコードに置き換えていくと完成します。

## 完成イメージ

- メモ一覧を見る
- メモを追加する
- メモを編集する
- メモを完了/未完了に切り替える
- メモを削除する
- メモを検索する
- カテゴリで絞り込む
- メモ詳細を見る
- 学習メモの件数を表示する
- OpenAPI UIでAPI仕様を見る

## 書く順番

1. `api/schemas/memo.ts`
2. `api/schemas/category.ts`
3. `api/schemas/stats.ts`
4. `prisma/schema.prisma`
5. `prisma/seed.ts`
6. `api/db/prisma.ts`
7. `api/routes/memos.ts`
8. `api/routes/categories.ts`
9. `api/routes/stats.ts`
10. `api/server.ts` にルーターを登録
11. `src/types/memo.ts`
12. `src/types/category.ts`
13. `src/types/stats.ts`
14. `src/api/memos.ts`
15. `src/api/categories.ts`
16. `src/api/stats.ts`
17. `src/components/MemoForm.vue`
18. `src/components/MemoList.vue`
19. `src/components/MemoSearch.vue`
20. `src/components/MemoEditor.vue`
21. `src/components/MemoDetail.vue`
22. `src/components/MemoStats.vue`
23. `src/views/MemoApp.vue`
24. `src/App.vue` から `MemoApp` を表示

## API

```text
GET    /api/memos             メモ一覧、検索、カテゴリ絞り込み
GET    /api/memos/:id         メモ詳細
POST   /api/memos             メモ追加
PUT    /api/memos/:id         メモ編集
PATCH  /api/memos/:id/done    完了切り替え
DELETE /api/memos/:id         メモ削除

GET    /api/categories        カテゴリ一覧
POST   /api/categories        カテゴリ追加

GET    /api/stats             メモ件数
```

## DB

Prisma + SQLite を使います。

```text
prisma/
  schema.prisma      DBのテーブル定義
  seed.ts            初期データ

api/db/
  prisma.ts          Prisma Client
```

## 困ったとき

`docs/cheatsheet.md` に、Prisma / Hono / Zod / Vue / fetch の書き方メモがあります。

## 仕様とルール

- `docs/spec.html`: アプリ仕様書
- `docs/skills.md`: 学習スキル表
- `docs/rules.md`: 実装ルール
