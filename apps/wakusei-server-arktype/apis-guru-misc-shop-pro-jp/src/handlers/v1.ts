import { os } from '@orpc/server'
import { type } from 'arktype'

export const getV1InlineScriptTagsJson = os
  .route({
    method: 'GET',
    path: '/v1/inline_script_tags.json',
    tags: ['inline_script'],
    summary: 'インラインスクリプトタグの取得',
  })
  .output(
    type({
      'inline_script_tags?': type(
        type({
          'account_id?': type('string').describe('アカウントID'),
          'display_scope?': type("'all' | 'thanks_page' | 'cart'").describe(
            'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
          ),
          'id?': type('number.integer').describe('インラインスクリプトタグID'),
          'make_date?': type('number.integer').describe('作成日時'),
          'oauth_application_id?': type('number.integer').describe('アプリID'),
          'script?': type('string').describe('インラインスクリプト'),
          'trigger_event?': type("'object_builded'").describe(
            'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
          ),
          'update_date?': type('number.integer').describe('更新日時'),
          '+': 'reject',
        }),
      ).array(),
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
    type({
      'inline_script_tag?': type({
        'display_scope?': type("'all' | 'thanks_page' | 'cart'").describe(
          'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
        ),
        'script?': type('string').describe('インラインスクリプト'),
        'trigger_event?': type("'object_builded'").describe(
          'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
        ),
      }),
    }),
  )
  .output(
    type({
      'inline_script_tag?': type({
        'account_id?': type('string').describe('アカウントID'),
        'display_scope?': type("'all' | 'thanks_page' | 'cart'").describe(
          'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
        ),
        'id?': type('number.integer').describe('インラインスクリプトタグID'),
        'make_date?': type('number.integer').describe('作成日時'),
        'oauth_application_id?': type('number.integer').describe('アプリID'),
        'script?': type('string').describe('インラインスクリプト'),
        'trigger_event?': type("'object_builded'").describe(
          'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
        ),
        'update_date?': type('number.integer').describe('更新日時'),
        '+': 'reject',
      }),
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
    type({
      inlineScriptTagId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      'inline_script_tag?': type({
        'account_id?': type('string').describe('アカウントID'),
        'display_scope?': type("'all' | 'thanks_page' | 'cart'").describe(
          'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
        ),
        'id?': type('number.integer').describe('インラインスクリプトタグID'),
        'make_date?': type('number.integer').describe('作成日時'),
        'oauth_application_id?': type('number.integer').describe('アプリID'),
        'script?': type('string').describe('インラインスクリプト'),
        'trigger_event?': type("'object_builded'").describe(
          'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
        ),
        'update_date?': type('number.integer').describe('更新日時'),
        '+': 'reject',
      }),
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
    type({
      inlineScriptTagId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'inline_script_tag?': type({
        'display_scope?': type("'all' | 'thanks_page' | 'cart'").describe(
          'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
        ),
        'script?': type('string').describe('インラインスクリプト'),
        'trigger_event?': type("'object_builded'").describe(
          'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
        ),
      }),
    }),
  )
  .output(
    type({
      'inline_script_tag?': type({
        'account_id?': type('string').describe('アカウントID'),
        'display_scope?': type("'all' | 'thanks_page' | 'cart'").describe(
          'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
        ),
        'id?': type('number.integer').describe('インラインスクリプトタグID'),
        'make_date?': type('number.integer').describe('作成日時'),
        'oauth_application_id?': type('number.integer').describe('アプリID'),
        'script?': type('string').describe('インラインスクリプト'),
        'trigger_event?': type("'object_builded'").describe(
          'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
        ),
        'update_date?': type('number.integer').describe('更新日時'),
        '+': 'reject',
      }),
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
    type({
      inlineScriptTagId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      'script_tags?': type(
        type({
          'display_scope?': type("'all' | 'shop' | 'thanks_page' | 'cart'").describe(
            'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
          ),
          'id?': type('number.integer').describe('スクリプトタグID'),
          'make_date?': type('number.integer').describe('作成日時'),
          'src?': type('string').describe('スクリプトURL'),
          'update_date?': type('number.integer').describe('更新日時'),
          '+': 'reject',
        }),
      ).array(),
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
    type({
      'script_tag?': type({
        'display_scope?': type("'all' | 'shop' | 'thanks_page' | 'cart'").describe(
          'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
        ),
        'src?': type('string').describe('スクリプトURL'),
      }),
    }),
  )
  .output(
    type({
      'script_tag?': type({
        'display_scope?': type("'all' | 'shop' | 'thanks_page' | 'cart'").describe(
          'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
        ),
        'id?': type('number.integer').describe('スクリプトタグID'),
        'make_date?': type('number.integer').describe('作成日時'),
        'src?': type('string').describe('スクリプトURL'),
        'update_date?': type('number.integer').describe('更新日時'),
        '+': 'reject',
      }),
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
    type({
      scriptTagId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      'script_tag?': type({
        'display_scope?': type("'all' | 'shop' | 'thanks_page' | 'cart'").describe(
          'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
        ),
        'id?': type('number.integer').describe('スクリプトタグID'),
        'make_date?': type('number.integer').describe('作成日時'),
        'src?': type('string').describe('スクリプトURL'),
        'update_date?': type('number.integer').describe('更新日時'),
        '+': 'reject',
      }),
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
    type({
      scriptTagId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'script_tag?': type({
        'display_scope?': type("'all' | 'shop' | 'thanks_page' | 'cart'").describe(
          'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
        ),
        'src?': type('string').describe('スクリプトURL'),
      }),
    }),
  )
  .output(
    type({
      'script_tag?': type({
        'display_scope?': type("'all' | 'shop' | 'thanks_page' | 'cart'").describe(
          'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
        ),
        'id?': type('number.integer').describe('スクリプトタグID'),
        'make_date?': type('number.integer').describe('作成日時'),
        'src?': type('string').describe('スクリプトURL'),
        'update_date?': type('number.integer').describe('更新日時'),
        '+': 'reject',
      }),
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
    type({
      scriptTagId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
