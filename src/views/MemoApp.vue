<!-- このファイルが、学習メモアプリのメイン画面です。 -->

<script setup lang="ts">
// onMounted と ref を vue から import します。
// Memo / Category / MemoStats 型を import します。
// MemoForm / MemoList / MemoSearch / MemoEditor / MemoDetail / MemoStats を import します。
// api/memos から fetchMemos / fetchMemo / createMemo / updateMemo / updateMemoDone / deleteMemo を import します。
// api/categories から fetchCategories を import します。
// api/stats から fetchMemoStats を import します。

// memos を ref<Memo[]>([]) で作ります。
// categories を ref<Category[]>([]) で作ります。
// stats を ref<MemoStats | null>(null) で作ります。
// selectedMemo を ref<Memo | null>(null) で作ります。
// editingMemo を ref<Memo | null>(null) で作ります。
// loading を ref(false) で作ります。

// load 関数を作ります。
// loading を true にします。
// fetchMemos を呼んで memos.value に入れます。
// fetchCategories を呼んで categories.value に入れます。
// fetchMemoStats を呼んで stats.value に入れます。
// 最後に loading を false にします。

// handleSearch 関数を作ります。
// query を受け取ります。
// fetchMemos(query) を呼んで memos.value を更新します。

// handleCreate 関数を作ります。
// title / body / categoryId を受け取ります。
// createMemo({ title, body, categoryId }) を呼びます。
// 戻ってきた memo を memos.value に追加します。
// stats も再取得します。

// handleToggle 関数を作ります。
// id と done を受け取ります。
// updateMemoDone(id, { done }) を呼びます。
// 戻ってきた memo で memos.value の中身を更新します。
// stats も再取得します。

// handleSelect 関数を作ります。
// id を受け取ります。
// fetchMemo(id) を呼んで selectedMemo.value に入れます。

// handleEditStart 関数を作ります。
// memo を受け取って editingMemo.value に入れます。

// handleEditSave 関数を作ります。
// title / body / categoryId を受け取ります。
// editingMemo.value が null なら何もしません。
// updateMemo(editingMemo.value.id, input) を呼びます。
// memos.value と selectedMemo.value を更新します。
// editingMemo.value を null にします。

// handleEditCancel 関数を作ります。
// editingMemo.value を null にします。

// handleRemove 関数を作ります。
// id を受け取ります。
// deleteMemo(id) を呼びます。
// memos.value からその id のメモを取り除きます。
// selectedMemo が削除したメモなら null にします。
// stats も再取得します。

// onMounted で load を呼びます。
</script>

<template>
  <!-- main を作ります。 -->
  <!-- h1 に「学習メモ」と表示します。 -->
  <!-- MemoStats に stats を渡して表示します。 -->
  <!-- MemoSearch に categories を渡します。search イベントで handleSearch を呼びます。 -->
  <!-- MemoForm を表示し、submit イベントで handleCreate を呼びます。 -->
  <!-- loading が true なら「読み込み中...」を表示します。 -->
  <!-- loading が false なら MemoList を表示します。 -->
  <!-- MemoList に memos を渡します。 -->
  <!-- toggle イベントで handleToggle を呼びます。 -->
  <!-- select イベントで handleSelect を呼びます。 -->
  <!-- edit イベントで handleEditStart を呼びます。 -->
  <!-- remove イベントで handleRemove を呼びます。 -->
  <!-- editingMemo がある場合は MemoEditor を表示します。 -->
  <!-- editingMemo がない場合は MemoDetail を表示します。 -->
</template>
