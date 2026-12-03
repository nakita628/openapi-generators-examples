import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1InlineScriptTagsJson: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InlineScriptTagsJson: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InlineScriptTagsInlineScriptTagIdJson: t.procedure
    .input(v.object({ inlineScriptTagId: v.pipe(v.number(), v.integer()) }))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1InlineScriptTagsInlineScriptTagIdJson: t.procedure
    .input(
      v.object({
        inlineScriptTagId: v.pipe(v.number(), v.integer()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1InlineScriptTagsInlineScriptTagIdJson: t.procedure
    .input(v.object({ inlineScriptTagId: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ScriptTagsJson: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ScriptTagsJson: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ScriptTagsScriptTagIdJson: t.procedure
    .input(v.object({ scriptTagId: v.pipe(v.number(), v.integer()) }))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ScriptTagsScriptTagIdJson: t.procedure
    .input(
      v.object({
        scriptTagId: v.pipe(v.number(), v.integer()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ScriptTagsScriptTagIdJson: t.procedure
    .input(v.object({ scriptTagId: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
