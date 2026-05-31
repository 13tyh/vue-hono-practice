// このファイルには、VueからHono APIを呼ぶ関数を書きます。
// types/memo から必要な型を import します。

// fetchMemos 関数を export します。
// GET /api/memos を呼びます。
// 引数で query を受け取れるようにします。
// URLSearchParams を使って q / categoryId / done をURLに付けます。
// 戻り値の型は Promise<Memo[]> にします。

// fetchMemo 関数を export します。
// GET /api/memos/${id} を呼びます。
// 戻り値の型は Promise<Memo> にします。

// createMemo 関数を export します。
// POST /api/memos を呼びます。
// body には CreateMemoInput を JSON.stringify して入れます。
// 戻り値の型は Promise<Memo> にします。

// updateMemo 関数を export します。
// PUT /api/memos/${id} を呼びます。
// body には UpdateMemoInput を JSON.stringify して入れます。
// 戻り値の型は Promise<Memo> にします。

// updateMemoDone 関数を export します。
// PATCH /api/memos/${id}/done を呼びます。
// body には UpdateMemoDoneInput を JSON.stringify して入れます。
// 戻り値の型は Promise<Memo> にします。

// deleteMemo 関数を export します。
// DELETE /api/memos/${id} を呼びます。
// 戻り値は Promise<void> にします。
