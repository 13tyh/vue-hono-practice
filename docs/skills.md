# 学習スキル表

このアプリを作りながら身につけること。

## Level 1: APIの形を作る

- Zodでレスポンスの形を書く
- Zodでリクエストbodyの形を書く
- `z.infer` でTypeScript型を作る
- OpenAPIHonoでルートを書く
- Swagger UIでAPI仕様を見る

## Level 2: PrismaでDBを使う

- `schema.prisma` にmodelを書く
- migrateを実行する
- seedで初期データを作る
- `findMany` で一覧を取る
- `findUnique` で1件取る
- `create` で追加する
- `update` で編集する
- `delete` で削除する
- `where` で検索する
- `include` でリレーションを取得する

## Level 3: Vueで画面を作る

- `ref` で状態を持つ
- `onMounted` で初回読み込みする
- `computed` で表示用の値を作る
- propsで親から子へ値を渡す
- emitsで子から親へイベントを渡す
- `v-model` でフォーム入力を扱う
- `v-for` で一覧を表示する
- `v-if` で表示を切り替える

## Level 4: フロントとAPIをつなぐ

- `fetch` でGETする
- `fetch` でPOSTする
- `fetch` でPUT/PATCHする
- `fetch` でDELETEする
- query parameterを付ける
- API呼び出しを `src/api` に分ける
- 型を `src/types` に分ける

## Level 5: アプリらしくする

- loading表示を作る
- empty stateを作る
- 入力チェックを作る
- エラー表示を作る
- 検索と絞り込みを作る
- 詳細表示を作る
- 編集フォームを作る
