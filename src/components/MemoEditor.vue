<!-- このコンポーネントは、メモ編集フォームです。 -->

<script setup lang="ts">
// ref と watch を vue から import します。
// Memo 型と Category 型を import します。

// 親から memo と categories を受け取ります。

// 親へ save と cancel イベントを送るために defineEmits を使います。

// title / body / categoryId を ref で作ります。

// props.memo が変わったら、title / body / categoryId に値を入れ直します。

// handleSave 関数を作ります。
// title が空なら何もしません。
// save イベントで title / body / categoryId を親へ渡します。
</script>

<template>
  <!-- input で title を編集します。 -->
  <!-- textarea で body を編集します。 -->
  <!-- select で categoryId を選びます。 -->
  <!-- 保存ボタンを作ります。 -->
  <!-- キャンセルボタンを作ります。 -->
</template>
