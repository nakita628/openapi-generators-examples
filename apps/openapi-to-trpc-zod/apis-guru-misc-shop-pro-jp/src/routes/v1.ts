import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1InlineScriptTagsJson: t.procedure
    .output(
      z.object({
        inline_script_tags: z
          .array(
            z.strictObject({
              account_id: z
                .string()
                .meta({ description: 'アカウントID', examples: ['PA04511366'] })
                .exactOptional(),
              display_scope: z
                .enum(['all', 'thanks_page', 'cart'])
                .meta({
                  description:
                    'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                  examples: ['shop'],
                })
                .exactOptional(),
              id: z
                .int()
                .meta({ description: 'インラインスクリプトタグID', examples: [1342332] })
                .exactOptional(),
              make_date: z
                .int()
                .meta({ description: '作成日時', examples: [1465784944] })
                .exactOptional(),
              oauth_application_id: z
                .int()
                .meta({ description: 'アプリID', examples: [8102] })
                .exactOptional(),
              script: z
                .string()
                .meta({ description: 'インラインスクリプト', examples: ['console.log("aaaaa")'] })
                .exactOptional(),
              trigger_event: z
                .literal('object_builded')
                .meta({
                  description:
                    'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
                  examples: ['object_builded'],
                })
                .exactOptional(),
              update_date: z
                .int()
                .meta({ description: '更新日時', examples: [1494496809] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InlineScriptTagsJson: t.procedure
    .input(
      z.object({
        inline_script_tag: z
          .object({
            display_scope: z
              .enum(['all', 'thanks_page', 'cart'])
              .meta({
                description:
                  'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                examples: ['shop'],
              })
              .exactOptional(),
            script: z
              .string()
              .meta({ description: 'インラインスクリプト', examples: ['console.log("aaaaa")'] })
              .exactOptional(),
            trigger_event: z
              .literal('object_builded')
              .meta({
                description:
                  'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
                examples: ['object_builded'],
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        inline_script_tag: z
          .strictObject({
            account_id: z
              .string()
              .meta({ description: 'アカウントID', examples: ['PA04511366'] })
              .exactOptional(),
            display_scope: z
              .enum(['all', 'thanks_page', 'cart'])
              .meta({
                description:
                  'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                examples: ['shop'],
              })
              .exactOptional(),
            id: z
              .int()
              .meta({ description: 'インラインスクリプトタグID', examples: [1342332] })
              .exactOptional(),
            make_date: z
              .int()
              .meta({ description: '作成日時', examples: [1465784944] })
              .exactOptional(),
            oauth_application_id: z
              .int()
              .meta({ description: 'アプリID', examples: [8102] })
              .exactOptional(),
            script: z
              .string()
              .meta({ description: 'インラインスクリプト', examples: ['console.log("aaaaa")'] })
              .exactOptional(),
            trigger_event: z
              .literal('object_builded')
              .meta({
                description:
                  'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
                examples: ['object_builded'],
              })
              .exactOptional(),
            update_date: z
              .int()
              .meta({ description: '更新日時', examples: [1494496809] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InlineScriptTagsInlineScriptTagIdJson: t.procedure
    .input(z.object({ inlineScriptTagId: z.int() }))
    .output(
      z.object({
        inline_script_tag: z
          .strictObject({
            account_id: z
              .string()
              .meta({ description: 'アカウントID', examples: ['PA04511366'] })
              .exactOptional(),
            display_scope: z
              .enum(['all', 'thanks_page', 'cart'])
              .meta({
                description:
                  'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                examples: ['shop'],
              })
              .exactOptional(),
            id: z
              .int()
              .meta({ description: 'インラインスクリプトタグID', examples: [1342332] })
              .exactOptional(),
            make_date: z
              .int()
              .meta({ description: '作成日時', examples: [1465784944] })
              .exactOptional(),
            oauth_application_id: z
              .int()
              .meta({ description: 'アプリID', examples: [8102] })
              .exactOptional(),
            script: z
              .string()
              .meta({ description: 'インラインスクリプト', examples: ['console.log("aaaaa")'] })
              .exactOptional(),
            trigger_event: z
              .literal('object_builded')
              .meta({
                description:
                  'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
                examples: ['object_builded'],
              })
              .exactOptional(),
            update_date: z
              .int()
              .meta({ description: '更新日時', examples: [1494496809] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1InlineScriptTagsInlineScriptTagIdJson: t.procedure
    .input(
      z.object({
        inlineScriptTagId: z.int(),
        inline_script_tag: z
          .object({
            display_scope: z
              .enum(['all', 'thanks_page', 'cart'])
              .meta({
                description:
                  'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                examples: ['shop'],
              })
              .exactOptional(),
            script: z
              .string()
              .meta({ description: 'インラインスクリプト', examples: ['console.log("aaaaa")'] })
              .exactOptional(),
            trigger_event: z
              .literal('object_builded')
              .meta({
                description:
                  'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
                examples: ['object_builded'],
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        inline_script_tag: z
          .strictObject({
            account_id: z
              .string()
              .meta({ description: 'アカウントID', examples: ['PA04511366'] })
              .exactOptional(),
            display_scope: z
              .enum(['all', 'thanks_page', 'cart'])
              .meta({
                description:
                  'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                examples: ['shop'],
              })
              .exactOptional(),
            id: z
              .int()
              .meta({ description: 'インラインスクリプトタグID', examples: [1342332] })
              .exactOptional(),
            make_date: z
              .int()
              .meta({ description: '作成日時', examples: [1465784944] })
              .exactOptional(),
            oauth_application_id: z
              .int()
              .meta({ description: 'アプリID', examples: [8102] })
              .exactOptional(),
            script: z
              .string()
              .meta({ description: 'インラインスクリプト', examples: ['console.log("aaaaa")'] })
              .exactOptional(),
            trigger_event: z
              .literal('object_builded')
              .meta({
                description:
                  'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
                examples: ['object_builded'],
              })
              .exactOptional(),
            update_date: z
              .int()
              .meta({ description: '更新日時', examples: [1494496809] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1InlineScriptTagsInlineScriptTagIdJson: t.procedure
    .input(z.object({ inlineScriptTagId: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ScriptTagsJson: t.procedure
    .output(
      z.object({
        script_tags: z
          .array(
            z.strictObject({
              display_scope: z
                .enum(['all', 'shop', 'thanks_page', 'cart'])
                .meta({
                  description:
                    'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                  examples: ['shop'],
                })
                .exactOptional(),
              id: z
                .int()
                .meta({ description: 'スクリプトタグID', examples: [1342332] })
                .exactOptional(),
              make_date: z
                .int()
                .meta({ description: '作成日時', examples: [1465784944] })
                .exactOptional(),
              src: z
                .string()
                .meta({
                  description: 'スクリプトURL',
                  examples: ['https://example.com/example.js'],
                })
                .exactOptional(),
              update_date: z
                .int()
                .meta({ description: '更新日時', examples: [1494496809] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ScriptTagsJson: t.procedure
    .input(
      z.object({
        script_tag: z
          .object({
            display_scope: z
              .enum(['all', 'shop', 'thanks_page', 'cart'])
              .meta({
                description:
                  'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                examples: ['shop'],
              })
              .exactOptional(),
            src: z
              .string()
              .meta({ description: 'スクリプトURL', examples: ['https://example.com/example.js'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        script_tag: z
          .strictObject({
            display_scope: z
              .enum(['all', 'shop', 'thanks_page', 'cart'])
              .meta({
                description:
                  'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                examples: ['shop'],
              })
              .exactOptional(),
            id: z
              .int()
              .meta({ description: 'スクリプトタグID', examples: [1342332] })
              .exactOptional(),
            make_date: z
              .int()
              .meta({ description: '作成日時', examples: [1465784944] })
              .exactOptional(),
            src: z
              .string()
              .meta({ description: 'スクリプトURL', examples: ['https://example.com/example.js'] })
              .exactOptional(),
            update_date: z
              .int()
              .meta({ description: '更新日時', examples: [1494496809] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ScriptTagsScriptTagIdJson: t.procedure
    .input(z.object({ scriptTagId: z.int() }))
    .output(
      z.object({
        script_tag: z
          .strictObject({
            display_scope: z
              .enum(['all', 'shop', 'thanks_page', 'cart'])
              .meta({
                description:
                  'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                examples: ['shop'],
              })
              .exactOptional(),
            id: z
              .int()
              .meta({ description: 'スクリプトタグID', examples: [1342332] })
              .exactOptional(),
            make_date: z
              .int()
              .meta({ description: '作成日時', examples: [1465784944] })
              .exactOptional(),
            src: z
              .string()
              .meta({ description: 'スクリプトURL', examples: ['https://example.com/example.js'] })
              .exactOptional(),
            update_date: z
              .int()
              .meta({ description: '更新日時', examples: [1494496809] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ScriptTagsScriptTagIdJson: t.procedure
    .input(
      z.object({
        scriptTagId: z.int(),
        script_tag: z
          .object({
            display_scope: z
              .enum(['all', 'shop', 'thanks_page', 'cart'])
              .meta({
                description:
                  'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                examples: ['shop'],
              })
              .exactOptional(),
            src: z
              .string()
              .meta({ description: 'スクリプトURL', examples: ['https://example.com/example.js'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        script_tag: z
          .strictObject({
            display_scope: z
              .enum(['all', 'shop', 'thanks_page', 'cart'])
              .meta({
                description:
                  'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                examples: ['shop'],
              })
              .exactOptional(),
            id: z
              .int()
              .meta({ description: 'スクリプトタグID', examples: [1342332] })
              .exactOptional(),
            make_date: z
              .int()
              .meta({ description: '作成日時', examples: [1465784944] })
              .exactOptional(),
            src: z
              .string()
              .meta({ description: 'スクリプトURL', examples: ['https://example.com/example.js'] })
              .exactOptional(),
            update_date: z
              .int()
              .meta({ description: '更新日時', examples: [1494496809] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ScriptTagsScriptTagIdJson: t.procedure
    .input(z.object({ scriptTagId: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
