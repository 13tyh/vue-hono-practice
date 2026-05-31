<!-- このコンポーネントは、メモ一覧を表示します。 -->

<script setup lang="ts">
// types/memo から Memo 型を import します。

// 親から memos を受け取るために defineProps を使います。
// memos の型は Memo[] にします。

// 親へイベントを伝えるために defineEmits を使います。
// toggle には id:number と done:boolean を渡します。
// select には id:number を渡します。
// edit には memo:Memo を渡します。
// remove には id:number を渡します。
</script>

<template>
  <!-- ul を作ります。 -->
  <!-- li を v-for で memos の数だけ表示します。 -->
  <!-- checkbox を作ります。checked は memo.done にします。 -->
  <!-- checkbox が変わったら toggle イベントを emit します。 -->
  <!-- memo.title を表示します。 -->
  <!-- 詳細ボタンを作ります。クリックしたら select イベントを emit します。 -->
  <!-- 編集ボタンを作ります。クリックしたら edit イベントを emit します。 -->
  <!-- 削除ボタンを作ります。クリックしたら remove イベントを emit します。 -->
</template>
