import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1InlineScriptTagsJson: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inline_script_tags: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  account_id: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'アカウントID',
                      jsonSchemaExamples: ['PA04511366'],
                    }),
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
              ),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InlineScriptTagsJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inline_script_tag: Schema.optionalKey(
            Schema.Struct({
              display_scope: Schema.optionalKey(
                Schema.Literals(['all', 'thanks_page', 'cart']).annotate({
                  description:
                    'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                  jsonSchemaExamples: ['shop'],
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
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inline_script_tag: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                account_id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'アカウントID',
                    jsonSchemaExamples: ['PA04511366'],
                  }),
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
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InlineScriptTagsInlineScriptTagIdJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ inlineScriptTagId: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inline_script_tag: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                account_id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'アカウントID',
                    jsonSchemaExamples: ['PA04511366'],
                  }),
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
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1InlineScriptTagsInlineScriptTagIdJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inlineScriptTagId: Schema.Number.check(Schema.isInt()),
          inline_script_tag: Schema.optionalKey(
            Schema.Struct({
              display_scope: Schema.optionalKey(
                Schema.Literals(['all', 'thanks_page', 'cart']).annotate({
                  description:
                    'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                  jsonSchemaExamples: ['shop'],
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
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inline_script_tag: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                account_id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'アカウントID',
                    jsonSchemaExamples: ['PA04511366'],
                  }),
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
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1InlineScriptTagsInlineScriptTagIdJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ inlineScriptTagId: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ScriptTagsJson: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          script_tags: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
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
              ),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ScriptTagsJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          script_tag: Schema.optionalKey(
            Schema.Struct({
              display_scope: Schema.optionalKey(
                Schema.Literals(['all', 'shop', 'thanks_page', 'cart']).annotate({
                  description:
                    'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                  jsonSchemaExamples: ['shop'],
                }),
              ),
              src: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'スクリプトURL',
                  jsonSchemaExamples: ['https://example.com/example.js'],
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          script_tag: Schema.optionalKey(
            Schema.StructWithRest(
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
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ScriptTagsScriptTagIdJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ scriptTagId: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          script_tag: Schema.optionalKey(
            Schema.StructWithRest(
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
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ScriptTagsScriptTagIdJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scriptTagId: Schema.Number.check(Schema.isInt()),
          script_tag: Schema.optionalKey(
            Schema.Struct({
              display_scope: Schema.optionalKey(
                Schema.Literals(['all', 'shop', 'thanks_page', 'cart']).annotate({
                  description:
                    'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                  jsonSchemaExamples: ['shop'],
                }),
              ),
              src: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'スクリプトURL',
                  jsonSchemaExamples: ['https://example.com/example.js'],
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          script_tag: Schema.optionalKey(
            Schema.StructWithRest(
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
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ScriptTagsScriptTagIdJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ scriptTagId: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
