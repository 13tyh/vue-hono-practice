// このファイルには、統計APIのルートを書きます。
// OpenAPIHono と createRoute を import します。
// MemoStatsSchema を import します。
// api/db/prisma から prisma を import します。

// statsRouter を new OpenAPIHono() で作って export します。

// GET /stats のルート定義を書きます。
// response は MemoStatsSchema です。

// statsRouter.openapi(getStatsRoute, ...) を書きます。
// prisma.memo.count で total を数えます。
// prisma.memo.count({ where: { done: true } }) で done を数えます。
// prisma.memo.count({ where: { done: false } }) で active を数えます。
// prisma.category.count で categories を数えます。
// c.json で返します。
