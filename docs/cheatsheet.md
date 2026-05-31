# 困ったときに見るメモ

写経中に手が止まったら、このファイルを見ます。

## Prisma

### 1件取得

```ts
const memo = await prisma.memo.findUnique({
  where: { id }
})
```

### 一覧取得

```ts
const memos = await prisma.memo.findMany()
```

### 並び順

```ts
const memos = await prisma.memo.findMany({
  orderBy: { createdAt: 'desc' }
})
```

### whereの基本

```ts
const memos = await prisma.memo.findMany({
  where: {
    done: false
  }
})
```

### 部分一致検索

```ts
const memos = await prisma.memo.findMany({
  where: {
    title: {
      contains: q
    }
  }
})
```

### OR検索

```ts
const memos = await prisma.memo.findMany({
  where: {
    OR: [
      { title: { contains: q } },
      { body: { contains: q } }
    ]
  }
})
```

### 条件を後から組み立てる

```ts
const where = {
  ...(q ? { title: { contains: q } } : {}),
  ...(categoryId ? { categoryId } : {})
}

const memos = await prisma.memo.findMany({ where })
```

### リレーションを一緒に取得

```ts
const memos = await prisma.memo.findMany({
  include: {
    category: true
  }
})
```

### 関連先の条件で絞り込み

```ts
const memos = await prisma.memo.findMany({
  where: {
    category: {
      name: 'Vue'
    }
  }
})
```

### 作成

```ts
const memo = await prisma.memo.create({
  data: {
    title: body.title,
    body: body.body,
    categoryId: body.categoryId
  }
})
```

### 更新

```ts
const memo = await prisma.memo.update({
  where: { id },
  data: {
    title: body.title
  }
})
```

### 削除

```ts
await prisma.memo.delete({
  where: { id }
})
```

### 件数

```ts
const total = await prisma.memo.count()
const done = await prisma.memo.count({
  where: { done: true }
})
```

## Hono / OpenAPIHono

### ルート定義

```ts
const route = createRoute({
  method: 'get',
  path: '/memos',
  responses: {
    200: {
      description: 'メモ一覧',
      content: {
        'application/json': {
          schema: z.array(MemoSchema)
        }
      }
    }
  }
})
```

### JSONを返す

```ts
router.openapi(route, (c) => {
  return c.json({ message: 'ok' })
})
```

### request bodyを受け取る

```ts
const body = c.req.valid('json')
```

### URLパラメータを受け取る

```ts
const { id } = c.req.valid('param')
const memoId = Number(id)
```

### queryを受け取る

```ts
const query = c.req.valid('query')
```

### 404を返す

```ts
return c.json({ message: 'Not found' }, 404)
```

## Zod

### object

```ts
const MemoSchema = z.object({
  id: z.number(),
  title: z.string(),
  done: z.boolean()
})
```

### optional

```ts
const UpdateMemoSchema = z.object({
  title: z.string().optional()
})
```

### 配列

```ts
z.array(MemoSchema)
```

### 型を作る

```ts
type Memo = z.infer<typeof MemoSchema>
```

## Vue

### ref

```ts
const title = ref('')
title.value = 'Vue'
```

### 配列のref

```ts
const memos = ref<Memo[]>([])
memos.value.push(newMemo)
```

### onMounted

```ts
onMounted(() => {
  load()
})
```

### computed

```ts
const activeMemos = computed(() => {
  return memos.value.filter((memo) => !memo.done)
})
```

### props

```ts
const props = defineProps<{
  memos: Memo[]
}>()
```

### emits

```ts
const emit = defineEmits<{
  submit: [title: string]
}>()

emit('submit', title.value)
```

### v-model

```vue
<input v-model="title" />
```

### v-for

```vue
<li v-for="memo in memos" :key="memo.id">
  {{ memo.title }}
</li>
```

### 条件表示

```vue
<p v-if="loading">読み込み中...</p>
<MemoList v-else :memos="memos" />
```

### 子から親へイベント

```vue
<MemoForm @submit="handleCreate" />
```

## fetch

### GET

```ts
const res = await fetch('/api/memos')
const data = await res.json()
```

### POST

```ts
const res = await fetch('/api/memos', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(input)
})
```

### PUT

```ts
const res = await fetch(`/api/memos/${id}`, {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(input)
})
```

### PATCH

```ts
const res = await fetch(`/api/memos/${id}/done`, {
  method: 'PATCH',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ done })
})
```

### DELETE

```ts
await fetch(`/api/memos/${id}`, {
  method: 'DELETE'
})
```

### queryを付ける

```ts
const params = new URLSearchParams()
params.set('q', q)

const res = await fetch(`/api/memos?${params.toString()}`)
```
