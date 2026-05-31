// このファイルには、カテゴリAPIのルートを書きます。
// OpenAPIHono と createRoute を import します。
// CategorySchema / CreateCategorySchema / Category 型を import します。
// api/db/prisma から prisma を import します。

// categoryRouter を new OpenAPIHono() で作って export します。

// ここでは配列ではなく Prisma を使ってDBを操作します。

// GET /categories のルート定義を書きます。
// response は CategorySchema の配列です。

// POST /categories のルート定義を書きます。
// request body は CreateCategorySchema です。
// response は CategorySchema です。

// categoryRouter.openapi(listCategoriesRoute, ...) を書きます。
// prisma.category.findMany を使います。
// orderBy で id の昇順にします。
// 結果を返します。

// categoryRouter.openapi(createCategoryRoute, ...) を書きます。
// body を受け取ります。
// prisma.category.create を使います。
// status 201 で返します。
