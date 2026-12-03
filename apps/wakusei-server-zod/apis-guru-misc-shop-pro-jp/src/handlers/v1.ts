import { os } from '@orpc/server'
import * as z from 'zod'

export const getV1InlineScriptTagsJson = os
  .route({
    method: 'GET',
    path: '/v1/inline_script_tags.json',
    tags: ['inline_script'],
    summary: 'インラインスクリプトタグの取得',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1InlineScriptTagsJson = os
  .route({
    method: 'POST',
    path: '/v1/inline_script_tags.json',
    tags: ['inline_script'],
    summary: 'インラインスクリプトタグの登録',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1InlineScriptTagsInlineScriptTagIdJson = os
  .route({
    method: 'GET',
    path: '/v1/inline_script_tags/{inlineScriptTagId}.json',
    tags: ['inline_script'],
    summary: 'インラインスクリプトタグの取得',
  })
  .input(
    z.object({
      inlineScriptTagId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1InlineScriptTagsInlineScriptTagIdJson = os
  .route({
    method: 'PUT',
    path: '/v1/inline_script_tags/{inlineScriptTagId}.json',
    tags: ['inline_script'],
    summary: 'インラインスクリプトタグの更新',
  })
  .input(
    z.object({
      inlineScriptTagId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1InlineScriptTagsInlineScriptTagIdJson = os
  .route({
    method: 'DELETE',
    path: '/v1/inline_script_tags/{inlineScriptTagId}.json',
    tags: ['inline_script'],
    summary: 'インラインスクリプトタグの削除',
    successStatus: 204,
  })
  .input(
    z.object({
      inlineScriptTagId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ScriptTagsJson = os
  .route({
    method: 'GET',
    path: '/v1/script_tags.json',
    tags: ['script(deprecated)'],
    summary: 'スクリプトタグの取得',
  })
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
              .meta({ description: 'スクリプトURL', examples: ['https://example.com/example.js'] })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ScriptTagsJson = os
  .route({
    method: 'POST',
    path: '/v1/script_tags.json',
    tags: ['script(deprecated)'],
    summary: 'スクリプトタグの作成',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ScriptTagsScriptTagIdJson = os
  .route({
    method: 'GET',
    path: '/v1/script_tags/{scriptTagId}.json',
    tags: ['script(deprecated)'],
    summary: 'スクリプトタグの取得',
  })
  .input(
    z.object({
      scriptTagId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1ScriptTagsScriptTagIdJson = os
  .route({
    method: 'PUT',
    path: '/v1/script_tags/{scriptTagId}.json',
    tags: ['script(deprecated)'],
    summary: 'スクリプトタグの更新',
  })
  .input(
    z.object({
      scriptTagId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1ScriptTagsScriptTagIdJson = os
  .route({
    method: 'DELETE',
    path: '/v1/script_tags/{scriptTagId}.json',
    tags: ['script(deprecated)'],
    summary: 'スクリプトタグの削除',
    successStatus: 204,
  })
  .input(
    z.object({
      scriptTagId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
