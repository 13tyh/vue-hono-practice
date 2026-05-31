import { createRoute, OpenAPIHono } from '@hono/zod-openapi'
import { HelloSchema, type HelloResponse } from '../schemas/hello.js'

// ルーターを書くファイルです。
// 「どのURLにアクセスされたら、何を返すか」をここに書きます。
export const helloRouter = new OpenAPIHono()

// OpenAPI用に「どんなAPIか」を書きます。
const helloRoute = createRoute({
  method: 'get',
  path: '/hello',
  responses: {
    200: {
      description: 'Honoからのあいさつ',
      content: { 'application/json': { schema: HelloSchema } }
    }
  }
})

// 実際の処理を書きます。
// server.ts 側で /api を付けるので、ここでは /hello だけ書きます。
helloRouter.openapi(helloRoute, (c) => {
  const response: HelloResponse = {
    message: 'Hello from Hono!'
  }

  return c.json(response)
})
