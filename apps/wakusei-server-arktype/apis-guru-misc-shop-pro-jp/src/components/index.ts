import { type } from 'arktype'

export const ApplicationChargeSchema = type({
  'id?': type('string').describe('課金ID'),
  'make_date?': type('number.integer').describe('作成日時'),
  'point?': type('number.integer').describe('ポイント請求額(税抜)'),
  'update_date?': type('number.integer').describe('更新日時'),
  '+': 'reject',
})

export type ApplicationChargeSchema = typeof ApplicationChargeSchema.infer

export const CartScriptTagSchema = type({
  'account_id?': type('string').describe('アカウントID'),
  'id?': type('number.integer').describe('スクリプトタグID'),
  'integrity?': type('string').describe(
    'スクリプトファイルのハッシュ値（script tagのintegrity属性）',
  ),
  'make_date?': type('number.integer').describe('作成日時'),
  'oauth_application_id?': type('number.integer').describe('OAuthアプリケーションID'),
  'src?': type('string').describe('スクリプトURL'),
  'update_date?': type('number.integer').describe('更新日時'),
  '+': 'reject',
})

export type CartScriptTagSchema = typeof CartScriptTagSchema.infer

export const InlineScriptTagSchema = type({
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
})

export type InlineScriptTagSchema = typeof InlineScriptTagSchema.infer

export const ScriptTagSchema = type({
  'display_scope?': type("'all' | 'shop' | 'thanks_page' | 'cart'").describe(
    'スクリプトを出力するページ。\n\n- `all`: ショップページと注文完了ページの両方\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n- `cart`: カートの途中のページ\n',
  ),
  'id?': type('number.integer').describe('スクリプトタグID'),
  'make_date?': type('number.integer').describe('作成日時'),
  'src?': type('string').describe('スクリプトURL'),
  'update_date?': type('number.integer').describe('更新日時'),
  '+': 'reject',
})

export type ScriptTagSchema = typeof ScriptTagSchema.infer

export const ShopScriptTagSchema = type({
  'account_id?': type('string').describe('アカウントID'),
  'display_scope?': type("'shop' | 'thanks_page'").describe(
    'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
  ),
  'id?': type('number.integer').describe('スクリプトタグID'),
  'integrity?': type('string').describe(
    'スクリプトファイルのハッシュ値（script tagのintegrity属性）',
  ),
  'make_date?': type('number.integer').describe('作成日時'),
  'oauth_application_id?': type('number.integer').describe('OAuthアプリケーションID'),
  'src?': type('string').describe('スクリプトURL'),
  'update_date?': type('number.integer').describe('更新日時'),
  '+': 'reject',
})

export type ShopScriptTagSchema = typeof ShopScriptTagSchema.infer

export const UsageChargeSchema = type({
  'description?': type('string').describe('従量課金発生理由'),
  'id?': type('string').describe('従量課金ID'),
  'make_date?': type('number.integer').describe('作成日時'),
  'point?': type('number.integer').describe('ポイント請求額(税抜)'),
  'update_date?': type('number.integer').describe('更新日時'),
  '+': 'reject',
})

export type UsageChargeSchema = typeof UsageChargeSchema.infer
