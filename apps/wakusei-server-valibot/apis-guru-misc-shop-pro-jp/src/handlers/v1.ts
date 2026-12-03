import { os } from '@orpc/server'
import * as v from 'valibot'

export const getV1InlineScriptTagsJson = os
  .route({
    method: 'GET',
    path: '/v1/inline_script_tags.json',
    tags: ['inline_script'],
    summary: 'インラインスクリプトタグの取得',
  })
  .output(
    v.partial(
      v.object({
        inline_script_tags: v.array(
          v.partial(
            v.strictObject({
              account_id: v.pipe(
                v.string(),
                v.description('アカウントID'),
                v.metadata({ examples: ['PA04511366'] }),
              ),
              display_scope: v.pipe(
                v.picklist(['all', 'thanks_page', 'cart']),
                v.description(
                  'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                ),
                v.metadata({ examples: ['shop'] }),
              ),
              id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('インラインスクリプトタグID'),
                v.metadata({ examples: [1342332] }),
              ),
              make_date: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('作成日時'),
                v.metadata({ examples: [1465784944] }),
              ),
              oauth_application_id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('アプリID'),
                v.metadata({ examples: [8102] }),
              ),
              script: v.pipe(
                v.string(),
                v.description('インラインスクリプト'),
                v.metadata({ examples: ['console.log("aaaaa")'] }),
              ),
              trigger_event: v.pipe(
                v.literal('object_builded'),
                v.description(
                  'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
                ),
                v.metadata({ examples: ['object_builded'] }),
              ),
              update_date: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('更新日時'),
                v.metadata({ examples: [1494496809] }),
              ),
            }),
          ),
        ),
      }),
    ),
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
    v.partial(
      v.object({
        inline_script_tag: v.partial(
          v.object({
            display_scope: v.pipe(
              v.picklist(['all', 'thanks_page', 'cart']),
              v.description(
                'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
              ),
              v.metadata({ examples: ['shop'] }),
            ),
            script: v.pipe(
              v.string(),
              v.description('インラインスクリプト'),
              v.metadata({ examples: ['console.log("aaaaa")'] }),
            ),
            trigger_event: v.pipe(
              v.literal('object_builded'),
              v.description(
                'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
              ),
              v.metadata({ examples: ['object_builded'] }),
            ),
          }),
        ),
      }),
    ),
  )
  .output(
    v.partial(
      v.object({
        inline_script_tag: v.partial(
          v.strictObject({
            account_id: v.pipe(
              v.string(),
              v.description('アカウントID'),
              v.metadata({ examples: ['PA04511366'] }),
            ),
            display_scope: v.pipe(
              v.picklist(['all', 'thanks_page', 'cart']),
              v.description(
                'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
              ),
              v.metadata({ examples: ['shop'] }),
            ),
            id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('インラインスクリプトタグID'),
              v.metadata({ examples: [1342332] }),
            ),
            make_date: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('作成日時'),
              v.metadata({ examples: [1465784944] }),
            ),
            oauth_application_id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('アプリID'),
              v.metadata({ examples: [8102] }),
            ),
            script: v.pipe(
              v.string(),
              v.description('インラインスクリプト'),
              v.metadata({ examples: ['console.log("aaaaa")'] }),
            ),
            trigger_event: v.pipe(
              v.literal('object_builded'),
              v.description(
                'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
              ),
              v.metadata({ examples: ['object_builded'] }),
            ),
            update_date: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('更新日時'),
              v.metadata({ examples: [1494496809] }),
            ),
          }),
        ),
      }),
    ),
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
    v.object({
      inlineScriptTagId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        inline_script_tag: v.partial(
          v.strictObject({
            account_id: v.pipe(
              v.string(),
              v.description('アカウントID'),
              v.metadata({ examples: ['PA04511366'] }),
            ),
            display_scope: v.pipe(
              v.picklist(['all', 'thanks_page', 'cart']),
              v.description(
                'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
              ),
              v.metadata({ examples: ['shop'] }),
            ),
            id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('インラインスクリプトタグID'),
              v.metadata({ examples: [1342332] }),
            ),
            make_date: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('作成日時'),
              v.metadata({ examples: [1465784944] }),
            ),
            oauth_application_id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('アプリID'),
              v.metadata({ examples: [8102] }),
            ),
            script: v.pipe(
              v.string(),
              v.description('インラインスクリプト'),
              v.metadata({ examples: ['console.log("aaaaa")'] }),
            ),
            trigger_event: v.pipe(
              v.literal('object_builded'),
              v.description(
                'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
              ),
              v.metadata({ examples: ['object_builded'] }),
            ),
            update_date: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('更新日時'),
              v.metadata({ examples: [1494496809] }),
            ),
          }),
        ),
      }),
    ),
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
    v.object({
      inlineScriptTagId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      inline_script_tag: v.optional(
        v.partial(
          v.object({
            display_scope: v.pipe(
              v.picklist(['all', 'thanks_page', 'cart']),
              v.description(
                'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
              ),
              v.metadata({ examples: ['shop'] }),
            ),
            script: v.pipe(
              v.string(),
              v.description('インラインスクリプト'),
              v.metadata({ examples: ['console.log("aaaaa")'] }),
            ),
            trigger_event: v.pipe(
              v.literal('object_builded'),
              v.description(
                'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
              ),
              v.metadata({ examples: ['object_builded'] }),
            ),
          }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        inline_script_tag: v.partial(
          v.strictObject({
            account_id: v.pipe(
              v.string(),
              v.description('アカウントID'),
              v.metadata({ examples: ['PA04511366'] }),
            ),
            display_scope: v.pipe(
              v.picklist(['all', 'thanks_page', 'cart']),
              v.description(
                'インラインスクリプトを出力するページ。\n\n- `all`: カートの途中のページと注文完了ページの両方\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
              ),
              v.metadata({ examples: ['shop'] }),
            ),
            id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('インラインスクリプトタグID'),
              v.metadata({ examples: [1342332] }),
            ),
            make_date: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('作成日時'),
              v.metadata({ examples: [1465784944] }),
            ),
            oauth_application_id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('アプリID'),
              v.metadata({ examples: [8102] }),
            ),
            script: v.pipe(
              v.string(),
              v.description('インラインスクリプト'),
              v.metadata({ examples: ['console.log("aaaaa")'] }),
            ),
            trigger_event: v.pipe(
              v.literal('object_builded'),
              v.description(
                'インラインスクリプトを実行するタイミング。\n\n- `object_builded`: JSオブジェクトの作成が完了した時\n',
              ),
              v.metadata({ examples: ['object_builded'] }),
            ),
            update_date: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('更新日時'),
              v.metadata({ examples: [1494496809] }),
            ),
          }),
        ),
      }),
    ),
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
    v.object({
      inlineScriptTagId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.partial(
      v.object({
        script_tags: v.array(
          v.partial(
            v.strictObject({
              display_scope: v.pipe(
                v.picklist(['all', 'shop', 'thanks_page', 'cart']),
                v.description(
                  'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
                ),
                v.metadata({ examples: ['shop'] }),
              ),
              id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('スクリプトタグID'),
                v.metadata({ examples: [1342332] }),
              ),
              make_date: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('作成日時'),
                v.metadata({ examples: [1465784944] }),
              ),
              src: v.pipe(
                v.string(),
                v.description('スクリプトURL'),
                v.metadata({ examples: ['https://example.com/example.js'] }),
              ),
              update_date: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('更新日時'),
                v.metadata({ examples: [1494496809] }),
              ),
            }),
          ),
        ),
      }),
    ),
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
    v.partial(
      v.object({
        script_tag: v.partial(
          v.object({
            display_scope: v.pipe(
              v.picklist(['all', 'shop', 'thanks_page', 'cart']),
              v.description(
                'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
              ),
              v.metadata({ examples: ['shop'] }),
            ),
            src: v.pipe(
              v.string(),
              v.description('スクリプトURL'),
              v.metadata({ examples: ['https://example.com/example.js'] }),
            ),
          }),
        ),
      }),
    ),
  )
  .output(
    v.partial(
      v.object({
        script_tag: v.partial(
          v.strictObject({
            display_scope: v.pipe(
              v.picklist(['all', 'shop', 'thanks_page', 'cart']),
              v.description(
                'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
              ),
              v.metadata({ examples: ['shop'] }),
            ),
            id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('スクリプトタグID'),
              v.metadata({ examples: [1342332] }),
            ),
            make_date: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('作成日時'),
              v.metadata({ examples: [1465784944] }),
            ),
            src: v.pipe(
              v.string(),
              v.description('スクリプトURL'),
              v.metadata({ examples: ['https://example.com/example.js'] }),
            ),
            update_date: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('更新日時'),
              v.metadata({ examples: [1494496809] }),
            ),
          }),
        ),
      }),
    ),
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
    v.object({
      scriptTagId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        script_tag: v.partial(
          v.strictObject({
            display_scope: v.pipe(
              v.picklist(['all', 'shop', 'thanks_page', 'cart']),
              v.description(
                'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
              ),
              v.metadata({ examples: ['shop'] }),
            ),
            id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('スクリプトタグID'),
              v.metadata({ examples: [1342332] }),
            ),
            make_date: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('作成日時'),
              v.metadata({ examples: [1465784944] }),
            ),
            src: v.pipe(
              v.string(),
              v.description('スクリプトURL'),
              v.metadata({ examples: ['https://example.com/example.js'] }),
            ),
            update_date: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('更新日時'),
              v.metadata({ examples: [1494496809] }),
            ),
          }),
        ),
      }),
    ),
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
    v.object({
      scriptTagId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      script_tag: v.optional(
        v.partial(
          v.object({
            display_scope: v.pipe(
              v.picklist(['all', 'shop', 'thanks_page', 'cart']),
              v.description(
                'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
              ),
              v.metadata({ examples: ['shop'] }),
            ),
            src: v.pipe(
              v.string(),
              v.description('スクリプトURL'),
              v.metadata({ examples: ['https://example.com/example.js'] }),
            ),
          }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        script_tag: v.partial(
          v.strictObject({
            display_scope: v.pipe(
              v.picklist(['all', 'shop', 'thanks_page', 'cart']),
              v.description(
                'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
              ),
              v.metadata({ examples: ['shop'] }),
            ),
            id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('スクリプトタグID'),
              v.metadata({ examples: [1342332] }),
            ),
            make_date: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('作成日時'),
              v.metadata({ examples: [1465784944] }),
            ),
            src: v.pipe(
              v.string(),
              v.description('スクリプトURL'),
              v.metadata({ examples: ['https://example.com/example.js'] }),
            ),
            update_date: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('更新日時'),
              v.metadata({ examples: [1494496809] }),
            ),
          }),
        ),
      }),
    ),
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
    v.object({
      scriptTagId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
