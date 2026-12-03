import * as v from 'valibot'

export const ApplicationChargeSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.string(), v.description('課金ID'), v.metadata({ examples: ['T21SUDG'] })),
    make_date: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('作成日時'),
      v.metadata({ examples: [1465784944] }),
    ),
    point: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('ポイント請求額(税抜)'),
      v.metadata({ examples: [500] }),
    ),
    update_date: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('更新日時'),
      v.metadata({ examples: [1494496809] }),
    ),
  }),
)

export type ApplicationChargeSchema = v.InferOutput<typeof ApplicationChargeSchema>

export const CartScriptTagSchema = v.partial(
  v.strictObject({
    account_id: v.pipe(
      v.string(),
      v.description('アカウントID'),
      v.metadata({ examples: ['PA12345678'] }),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('スクリプトタグID'),
      v.metadata({ examples: [1342332] }),
    ),
    integrity: v.pipe(
      v.string(),
      v.description('スクリプトファイルのハッシュ値（script tagのintegrity属性）'),
      v.metadata({
        examples: ['sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC'],
      }),
    ),
    make_date: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('作成日時'),
      v.metadata({ examples: [1465784944] }),
    ),
    oauth_application_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('OAuthアプリケーションID'),
      v.metadata({ examples: [12] }),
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
)

export type CartScriptTagSchema = v.InferOutput<typeof CartScriptTagSchema>

export const InlineScriptTagSchema = v.partial(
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
)

export type InlineScriptTagSchema = v.InferOutput<typeof InlineScriptTagSchema>

export const ScriptTagSchema = v.partial(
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
)

export type ScriptTagSchema = v.InferOutput<typeof ScriptTagSchema>

export const ShopScriptTagSchema = v.partial(
  v.strictObject({
    account_id: v.pipe(
      v.string(),
      v.description('アカウントID'),
      v.metadata({ examples: ['PA12345678'] }),
    ),
    display_scope: v.pipe(
      v.picklist(['shop', 'thanks_page']),
      v.description(
        'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
      ),
      v.metadata({ examples: ['shop'] }),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('スクリプトタグID'),
      v.metadata({ examples: [1342332] }),
    ),
    integrity: v.pipe(
      v.string(),
      v.description('スクリプトファイルのハッシュ値（script tagのintegrity属性）'),
      v.metadata({
        examples: ['sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC'],
      }),
    ),
    make_date: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('作成日時'),
      v.metadata({ examples: [1465784944] }),
    ),
    oauth_application_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('OAuthアプリケーションID'),
      v.metadata({ examples: [12] }),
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
)

export type ShopScriptTagSchema = v.InferOutput<typeof ShopScriptTagSchema>

export const UsageChargeSchema = v.partial(
  v.strictObject({
    description: v.pipe(
      v.string(),
      v.description('従量課金発生理由'),
      v.metadata({ examples: ['2019/4 メール送信分'] }),
    ),
    id: v.pipe(v.string(), v.description('従量課金ID'), v.metadata({ examples: ['X20SHDG'] })),
    make_date: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('作成日時'),
      v.metadata({ examples: [1465784944] }),
    ),
    point: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('ポイント請求額(税抜)'),
      v.metadata({ examples: [100] }),
    ),
    update_date: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('更新日時'),
      v.metadata({ examples: [1494496809] }),
    ),
  }),
)

export type UsageChargeSchema = v.InferOutput<typeof UsageChargeSchema>
