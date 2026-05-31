<script setup lang="ts">
import { onMounted, ref } from 'vue'

// 1. refは「画面に表示する値」を入れる箱です。
//    message.valueを書き換えると、template側の表示も変わります。
const message = ref('読み込み中...')

// 2. APIから返ってくるJSONの形をTypeScriptで書きます。
type HelloResponse = {
  message: string
}

// 3. HonoのAPIを呼ぶ関数です。
//    fetch('/api/hello') は vite.config.ts の proxy 経由で
//    http://127.0.0.1:8787/api/hello に届きます。
async function loadHello() {
  const res = await fetch('/api/hello')
  const data: HelloResponse = await res.json()

  // 4. APIから受け取った値を画面用の箱に入れます。
  message.value = data.message
}

// 5. 画面が表示されたタイミングでAPIを呼びます。
onMounted(() => {
  loadHello()
})

// 練習1:
// messageの初期値「読み込み中...」を変えて、画面を確認してみましょう。
//
// 練習2:
// api/server.ts の message を変えて、ブラウザを更新してみましょう。
//
// 練習3:
// loadHelloの中で console.log(data) を書いて、
// ブラウザの開発者ツールで確認してみましょう。
</script>

<template>
  <main class="page">
    <section class="panel">
      <p class="label">Vue 3 + Hono</p>
      <h1>{{ message }}</h1>
      <p class="hint">コメントを上から読んで、少しずつ自分で書き換える練習用です。</p>

      <div class="links">
        <a href="/ui" target="_blank">OpenAPI UI</a>
        <a href="/doc" target="_blank">OpenAPI JSON</a>
      </div>
    </section>
  </main>
</template>
