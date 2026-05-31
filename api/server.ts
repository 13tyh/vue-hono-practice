import { serve } from '@hono/node-server'
import { swaggerUI } from '@hono/swagger-ui'
import { OpenAPIHono } from '@hono/zod-openapi'
import { helloRouter } from './routes/hello.js'

// サーバー全体をまとめるファイルです。
const app = new OpenAPIHono()

// /api/hello は helloRouter に任せます。
app.route('/api', helloRouter)

// 練習1:
// api/routes/hello.ts の message を好きな文字に変えてみましょう。
//
// 練習2:
// api/schemas/hello.ts の HelloSchema に count を追加してみましょう。
//
// 練習3:
// schemas/profile.ts と routes/profile.ts を作って、
// server.ts で app.route('/api', profileRouter) を追加してみましょう。

// OpenAPI JSONを出す場所です。
app.doc('/doc', {
  openapi: '3.0.0',
  info: {
    title: 'Vue + Hono Practice API',
    version: '0.1.0'
  }
})

// ブラウザでAPI仕様を見る画面です。
app.get('/ui', swaggerUI({ url: '/doc' }))

// APIサーバーを起動します。
serve({ fetch: app.fetch, port: 8787 }, (info) => {
  console.log(`API server: http://127.0.0.1:${info.port}`)
})
