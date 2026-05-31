import { z } from '@hono/zod-openapi'

// APIで返すJSONの形を書くファイルです。
// 今回は { message: '...' } という形を定義します。
export const HelloSchema = z
  .object({
    message: z.string().openapi({ example: 'Hello from Hono!' })
  })
  .openapi('Hello')

// TypeScript用の型もスキーマから作れます。
// 同じ形を2回書かなくてよくなります。
export type HelloResponse = z.infer<typeof HelloSchema>
