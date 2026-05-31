// このファイルには、メモAPIのルートを書きます。
// OpenAPIHono と createRoute を import します。
// schemaファイルから必要なSchemaと型を import します。
// api/db/prisma から prisma を import します。

// memoRouter を new OpenAPIHono() で作って export します。

// ここでは配列ではなく Prisma を使ってDBを操作します。

// GET /memos のルート定義を書きます。
// query には MemoQuerySchema を指定します。
// response は MemoSchema の配列です。

// GET /memos/{id} のルート定義を書きます。
// params には MemoParamSchema を指定します。
// response は MemoSchema です。

// POST /memos のルート定義を書きます。
// request body は CreateMemoSchema です。
// response は MemoSchema です。

// PUT /memos/{id} のルート定義を書きます。
// params には MemoParamSchema を指定します。
// request body は UpdateMemoSchema です。
// response は MemoSchema です。

// PATCH /memos/{id}/done のルート定義を書きます。
// params には MemoParamSchema を指定します。
// request body は UpdateMemoDoneSchema です。
// response は MemoSchema です。

// DELETE /memos/{id} のルート定義を書きます。
// params には MemoParamSchema を指定します。
// response は { ok: boolean } の形にします。

// memoRouter.openapi(listMemosRoute, ...) を書きます。
// c.req.valid('query') で q / categoryId / done を受け取ります。
// prisma.memo.findMany を使います。
// where に検索条件を書きます。
// orderBy で createdAt の降順にします。
// 結果を c.json で返します。

// memoRouter.openapi(getMemoRoute, ...) を書きます。
// c.req.valid('param') で id を受け取ります。
// prisma.memo.findUnique を使います。
// 見つからなければ 404 を返します。
// 見つかったら c.json で返します。

// memoRouter.openapi(createMemoRoute, ...) を書きます。
// c.req.valid('json') で body を受け取ります。
// prisma.memo.create を使います。
// status 201 で返します。

// memoRouter.openapi(editMemoRoute, ...) を書きます。
// c.req.valid('param') で id を受け取ります。
// c.req.valid('json') で body を受け取ります。
// prisma.memo.update を使います。
// 対象が存在しない場合のエラー処理も書きます。
// 更新した memo を返します。

// memoRouter.openapi(updateMemoDoneRoute, ...) を書きます。
// c.req.valid('param') で id を受け取ります。
// c.req.valid('json') で body を受け取ります。
// prisma.memo.update を使って done だけ更新します。
// 更新した memo を返します。

// memoRouter.openapi(deleteMemoRoute, ...) を書きます。
// c.req.valid('param') で id を受け取ります。
// prisma.memo.delete を使います。
// c.json({ ok: true }) を返します。
