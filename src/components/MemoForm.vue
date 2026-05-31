<!-- このコンポーネントは、メモを追加するフォームです。 -->

<script setup lang="ts">
// ref を vue から import します。

// 親コンポーネントへ「追加して」と伝えるために defineEmits を使います。
// emit名は submit にします。
// 渡す値は title / body / categoryId にします。

// 親から categories を受け取ります。

// 入力中の文字を入れる title を ref('') で作ります。
// 入力中の本文を入れる body を ref('') で作ります。
// 選択中のカテゴリIDを入れる categoryId を ref<number | null>(null) で作ります。

// handleSubmit 関数を作ります。
// title が空なら何もしません。
// categoryId が null なら何もしません。
// 空でなければ emit('submit', { title, body, categoryId }) を呼びます。
// 最後に title と body を空文字に戻します。
</script>

<template>
  <!-- form を作ります。submit時に handleSubmit を呼びます。 -->
  <!-- input を作ります。v-model で title とつなぎます。 -->
  <!-- textarea を作ります。v-model で body とつなぎます。 -->
  <!-- select を作ります。カテゴリを選べるようにします。 -->
  <!-- button を作ります。文字は「追加」にします。 -->
</template>
