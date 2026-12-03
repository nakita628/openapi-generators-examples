import * as z from 'zod'

export const ApplicationChargeSchema = z.strictObject({
  id: z
    .string()
    .meta({ description: '課金ID', examples: ['T21SUDG'] })
    .exactOptional(),
  make_date: z
    .int()
    .meta({ description: '作成日時', examples: [1465784944] })
    .exactOptional(),
  point: z
    .int()
    .meta({ description: 'ポイント請求額(税抜)', examples: [500] })
    .exactOptional(),
  update_date: z
    .int()
    .meta({ description: '更新日時', examples: [1494496809] })
    .exactOptional(),
})

export type ApplicationChargeSchema = z.infer<typeof ApplicationChargeSchema>

export const CartScriptTagSchema = z.strictObject({
  account_id: z
    .string()
    .meta({ description: 'アカウントID', examples: ['PA12345678'] })
    .exactOptional(),
  id: z
    .int()
    .meta({ description: 'スクリプトタグID', examples: [1342332] })
    .exactOptional(),
  integrity: z
    .string()
    .meta({
      description: 'スクリプトファイルのハッシュ値（script tagのintegrity属性）',
      examples: ['sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC'],
    })
    .exactOptional(),
  make_date: z
    .int()
    .meta({ description: '作成日時', examples: [1465784944] })
    .exactOptional(),
  oauth_application_id: z
    .int()
    .meta({ description: 'OAuthアプリケーションID', examples: [12] })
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

export type CartScriptTagSchema = z.infer<typeof CartScriptTagSchema>

export const InlineScriptTagSchema = z.strictObject({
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

export type InlineScriptTagSchema = z.infer<typeof InlineScriptTagSchema>

export const ScriptTagSchema = z.strictObject({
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

export type ScriptTagSchema = z.infer<typeof ScriptTagSchema>

export const ShopScriptTagSchema = z.strictObject({
  account_id: z
    .string()
    .meta({ description: 'アカウントID', examples: ['PA12345678'] })
    .exactOptional(),
  display_scope: z
    .enum(['shop', 'thanks_page'])
    .meta({
      description:
        'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
      examples: ['shop'],
    })
    .exactOptional(),
  id: z
    .int()
    .meta({ description: 'スクリプトタグID', examples: [1342332] })
    .exactOptional(),
  integrity: z
    .string()
    .meta({
      description: 'スクリプトファイルのハッシュ値（script tagのintegrity属性）',
      examples: ['sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC'],
    })
    .exactOptional(),
  make_date: z
    .int()
    .meta({ description: '作成日時', examples: [1465784944] })
    .exactOptional(),
  oauth_application_id: z
    .int()
    .meta({ description: 'OAuthアプリケーションID', examples: [12] })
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

export type ShopScriptTagSchema = z.infer<typeof ShopScriptTagSchema>

export const UsageChargeSchema = z.strictObject({
  description: z
    .string()
    .meta({ description: '従量課金発生理由', examples: ['2019/4 メール送信分'] })
    .exactOptional(),
  id: z
    .string()
    .meta({ description: '従量課金ID', examples: ['X20SHDG'] })
    .exactOptional(),
  make_date: z
    .int()
    .meta({ description: '作成日時', examples: [1465784944] })
    .exactOptional(),
  point: z
    .int()
    .meta({ description: 'ポイント請求額(税抜)', examples: [100] })
    .exactOptional(),
  update_date: z
    .int()
    .meta({ description: '更新日時', examples: [1494496809] })
    .exactOptional(),
})

export type UsageChargeSchema = z.infer<typeof UsageChargeSchema>
