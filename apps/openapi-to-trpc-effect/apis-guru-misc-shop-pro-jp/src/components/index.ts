import { Schema } from 'effect'

export const ApplicationChargeSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({ description: '課金ID', jsonSchemaExamples: ['T21SUDG'] }),
    ),
    make_date: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: '作成日時',
        jsonSchemaExamples: [1465784944],
      }),
    ),
    point: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'ポイント請求額(税抜)',
        jsonSchemaExamples: [500],
      }),
    ),
    update_date: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: '更新日時',
        jsonSchemaExamples: [1494496809],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'make_date', 'point', 'update_date'].includes(key)),
  ),
)

export type ApplicationChargeSchema = Schema.Schema.Type<typeof ApplicationChargeSchema>

export const CartScriptTagSchema = Schema.StructWithRest(
  Schema.Struct({
    account_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'アカウントID', jsonSchemaExamples: ['PA12345678'] }),
    ),
    id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'スクリプトタグID',
        jsonSchemaExamples: [1342332],
      }),
    ),
    integrity: Schema.optionalKey(
      Schema.String.annotate({
        description: 'スクリプトファイルのハッシュ値（script tagのintegrity属性）',
        jsonSchemaExamples: [
          'sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC',
        ],
      }),
    ),
    make_date: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: '作成日時',
        jsonSchemaExamples: [1465784944],
      }),
    ),
    oauth_application_id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'OAuthアプリケーションID',
        jsonSchemaExamples: [12],
      }),
    ),
    src: Schema.optionalKey(
      Schema.String.annotate({
        description: 'スクリプトURL',
        jsonSchemaExamples: ['https://example.com/example.js'],
      }),
    ),
    update_date: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: '更新日時',
        jsonSchemaExamples: [1494496809],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'account_id',
        'id',
        'integrity',
        'make_date',
        'oauth_application_id',
        'src',
        'update_date',
      ].includes(key),
    ),
  ),
)

export type CartScriptTagSchema = Schema.Schema.Type<typeof CartScriptTagSchema>

export const InlineScriptTagSchema = Schema.StructWithRest(
  Schema.Struct({
    account_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'アカウントID', jsonSchemaExamples: ['PA04511366'] }),
    ),
    display_scope: Schema.optionalKey(
      Schema.Literals(['all', 'thanks_page', 'cart']).annotate({
        description:
          'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
        jsonSchemaExamples: ['shop'],
      }),
    ),
    id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'インラインスクリプトタグID',
        jsonSchemaExamples: [1342332],
      }),
    ),
    make_date: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: '作成日時',
        jsonSchemaExamples: [1465784944],
      }),
    ),
    oauth_application_id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'アプリID',
        jsonSchemaExamples: [8102],
      }),
    ),
    script: Schema.optionalKey(
      Schema.String.annotate({
        description: 'インラインスクリプト',
        jsonSchemaExamples: ['console.log("aaaaa")'],
      }),
    ),
    trigger_event: Schema.optionalKey(
      Schema.Literal('object_builded').annotate({
        description:
          'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
        jsonSchemaExamples: ['object_builded'],
      }),
    ),
    update_date: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: '更新日時',
        jsonSchemaExamples: [1494496809],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'account_id',
        'display_scope',
        'id',
        'make_date',
        'oauth_application_id',
        'script',
        'trigger_event',
        'update_date',
      ].includes(key),
    ),
  ),
)

export type InlineScriptTagSchema = Schema.Schema.Type<typeof InlineScriptTagSchema>

export const ScriptTagSchema = Schema.StructWithRest(
  Schema.Struct({
    display_scope: Schema.optionalKey(
      Schema.Literals(['all', 'shop', 'thanks_page', 'cart']).annotate({
        description:
          'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
        jsonSchemaExamples: ['shop'],
      }),
    ),
    id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'スクリプトタグID',
        jsonSchemaExamples: [1342332],
      }),
    ),
    make_date: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: '作成日時',
        jsonSchemaExamples: [1465784944],
      }),
    ),
    src: Schema.optionalKey(
      Schema.String.annotate({
        description: 'スクリプトURL',
        jsonSchemaExamples: ['https://example.com/example.js'],
      }),
    ),
    update_date: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: '更新日時',
        jsonSchemaExamples: [1494496809],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['display_scope', 'id', 'make_date', 'src', 'update_date'].includes(key),
    ),
  ),
)

export type ScriptTagSchema = Schema.Schema.Type<typeof ScriptTagSchema>

export const ShopScriptTagSchema = Schema.StructWithRest(
  Schema.Struct({
    account_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'アカウントID', jsonSchemaExamples: ['PA12345678'] }),
    ),
    display_scope: Schema.optionalKey(
      Schema.Literals(['shop', 'thanks_page']).annotate({
        description:
          'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
        jsonSchemaExamples: ['shop'],
      }),
    ),
    id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'スクリプトタグID',
        jsonSchemaExamples: [1342332],
      }),
    ),
    integrity: Schema.optionalKey(
      Schema.String.annotate({
        description: 'スクリプトファイルのハッシュ値（script tagのintegrity属性）',
        jsonSchemaExamples: [
          'sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC',
        ],
      }),
    ),
    make_date: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: '作成日時',
        jsonSchemaExamples: [1465784944],
      }),
    ),
    oauth_application_id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'OAuthアプリケーションID',
        jsonSchemaExamples: [12],
      }),
    ),
    src: Schema.optionalKey(
      Schema.String.annotate({
        description: 'スクリプトURL',
        jsonSchemaExamples: ['https://example.com/example.js'],
      }),
    ),
    update_date: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: '更新日時',
        jsonSchemaExamples: [1494496809],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'account_id',
        'display_scope',
        'id',
        'integrity',
        'make_date',
        'oauth_application_id',
        'src',
        'update_date',
      ].includes(key),
    ),
  ),
)

export type ShopScriptTagSchema = Schema.Schema.Type<typeof ShopScriptTagSchema>

export const UsageChargeSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: '従量課金発生理由',
        jsonSchemaExamples: ['2019/4 メール送信分'],
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({ description: '従量課金ID', jsonSchemaExamples: ['X20SHDG'] }),
    ),
    make_date: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: '作成日時',
        jsonSchemaExamples: [1465784944],
      }),
    ),
    point: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'ポイント請求額(税抜)',
        jsonSchemaExamples: [100],
      }),
    ),
    update_date: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: '更新日時',
        jsonSchemaExamples: [1494496809],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['description', 'id', 'make_date', 'point', 'update_date'].includes(key),
    ),
  ),
)

export type UsageChargeSchema = Schema.Schema.Type<typeof UsageChargeSchema>
