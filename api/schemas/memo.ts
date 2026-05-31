// このファイルには、メモアプリで使うデータの形を書きます。
// まず @hono/zod-openapi から z を import します。

// MemoSchema を作ります。
// id は number
// title は string
// body は string
// categoryId は number
// done は boolean
// createdAt は string
// updatedAt は string
// 最後に .openapi('Memo') を付けます。

// CreateMemoSchema を作ります。
// title は string
// body は string
// categoryId は number
// 空文字を禁止したいので .min(1) を付けます。
// 最後に .openapi('CreateMemo') を付けます。

// UpdateMemoSchema を作ります。
// title は string
// body は string
// categoryId は number
// すべて optional にします。
// 最後に .openapi('UpdateMemo') を付けます。

// UpdateMemoDoneSchema を作ります。
// done は boolean
// 最後に .openapi('UpdateMemoDone') を付けます。

// MemoQuerySchema を作ります。
// q は string の optional
// categoryId は string の optional
// done は string の optional
// GET /api/memos の絞り込みで使います。

// MemoParamSchema を作ります。
// id は string
// /api/memos/{id} の id を受け取るために使います。

// z.infer を使って Memo 型を export します。

// z.infer を使って CreateMemo 型を export します。

// z.infer を使って UpdateMemo 型を export します。

// z.infer を使って UpdateMemoDone 型を export します。
