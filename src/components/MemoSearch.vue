<!-- このコンポーネントは、検索と絞り込みを担当します。 -->

<script setup lang="ts">
// ref と watch を vue から import します。
// Category 型を import します。

// 親から categories を受け取るために defineProps を使います。

// 親へ search イベントを送るために defineEmits を使います。
// search では q / categoryId / done を渡します。

// q を ref('') で作ります。
// categoryId を ref('') で作ります。
// done を ref('') で作ります。

// watch を使って q / categoryId / done が変わったら search を emit します。
</script>

<template>
  <!-- input を作ります。placeholder は「検索」にします。 -->
  <!-- select を作ります。カテゴリ一覧を option で表示します。 -->
  <!-- select を作ります。すべて / 未完了 / 完了済み を選べるようにします。 -->
</template>
