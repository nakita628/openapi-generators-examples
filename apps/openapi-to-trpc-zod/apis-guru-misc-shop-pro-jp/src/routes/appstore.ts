import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const appstoreRouter = t.router({
  postAppstoreV1ApplicationChargesJson: t.procedure
    .input(
      z.object({
        application_charge: z
          .object({
            application_charge_source_id: z
              .string()
              .meta({ description: 'アプリ内課金ID', examples: ['5S1DAG'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        application_charge: z
          .strictObject({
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
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppstoreV1InstallationJson: t.procedure
    .output(
      z.object({
        account_id: z
          .string()
          .meta({
            description: 'アンインストールしたショップオーナーのアカウントID',
            examples: ['PA00000000'],
          })
          .exactOptional(),
        application_charge_source_id: z
          .string()
          .meta({ description: 'プラン課金ID', examples: ['5S1DAG'] })
          .exactOptional(),
        recurring_application_charge_id: z
          .string()
          .meta({ description: '（買い切り以外の課金の場合）課金契約ID', examples: ['F3WQ1S'] })
          .exactOptional(),
        uninstalled_at: z
          .int()
          .meta({ description: 'アンインストール日時', examples: [1569920014] })
          .exactOptional(),
        usage_charge: z
          .object({
            api_token: z
              .string()
              .meta({
                description: 'アンインストール後に従量課金APIを利用いただくために必要な情報',
                examples: ['token'],
              })
              .exactOptional(),
            closing_on: z
              .int()
              .meta({ description: 'ポイント締め日', examples: [1572598664] })
              .exactOptional(),
          })
          .meta({ description: '（従量課金の場合）従量課金アンインストール情報' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppstoreV1RecurringApplicationChargesRecurringApplicationChargeIdUsageChargesJson: t.procedure
    .input(
      z.object({
        recurringApplicationChargeId: z.string(),
        usage_charge: z
          .object({
            description: z
              .string()
              .max(50)
              .meta({
                description:
                  '従量課金の発生理由。使用可能文字は ASCII, JIS X 0208, JIS X 0201, JIS X 0212に限ります。（[デベロッパー](https://developer.shop-pro.jp) ページに掲載される各アプリの「従量課金」一覧で登録内容を確認できます。カラーミーショップ側がこのパラメータを参照して課金の内容を確認することがあります。）',
                examples: ['2019/4 メール送信分'],
              }),
            point: z
              .int()
              .meta({
                description:
                  'ポイント数（税抜）。100 円以上 100 万円以下が指定可能。このポイントに消費税を加算してショップオーナーに請求します。',
                examples: [100],
              }),
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        usage_charge: z
          .strictObject({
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
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppstoreV1ScriptTagsJson: t.procedure
    .output(
      z.object({
        script_tags: z
          .array(
            z.strictObject({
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
                  examples: [
                    'sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC',
                  ],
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
  postAppstoreV1ScriptTagsJson: t.procedure
    .input(
      z.object({
        script_tag: z
          .object({
            display_scope: z
              .enum(['shop', 'thanks_page'])
              .meta({
                description:
                  'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
                examples: ['shop'],
              })
              .exactOptional(),
            integrity: z
              .string()
              .meta({
                description:
                  'スクリプトのハッシュ値をBase64エンコードした値を設定します。この値はスクリプトタグのIntegrity属性値として利用されます。\n詳しくは [サブリソース完全性 - Web セキュリティ | MDN](https://developer.mozilla.org/ja/docs/Web/Security/Subresource_Integrity) (外部サイト) をご覧ください。\n※この値が正しく設定されない場合はブラウザがスクリプトの読み込みをブロックします。この場合、一般的なWebブラウザ(e.g. Google Chrome, Firefox)の開発者ツールのコンソールでエラーを確認できます。\n',
                examples: [
                  'sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC',
                ],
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
                examples: [
                  'sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC',
                ],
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
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppstoreV1ScriptTagsScriptTagIdJson: t.procedure
    .input(z.object({ scriptTagId: z.int() }))
    .output(
      z.object({
        script_tag: z
          .strictObject({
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
                examples: [
                  'sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC',
                ],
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
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppstoreV1ScriptTagsScriptTagIdJson: t.procedure
    .input(
      z.object({
        scriptTagId: z.int(),
        script_tag: z
          .object({
            display_scope: z
              .enum(['shop', 'thanks_page'])
              .meta({
                description:
                  'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
                examples: ['shop'],
              })
              .exactOptional(),
            integrity: z
              .string()
              .meta({
                description:
                  'スクリプトのハッシュ値をBase64エンコードした値を設定します。この値はスクリプトタグのIntegrity属性値として利用されます。\n詳しくは [サブリソース完全性 - Web セキュリティ | MDN](https://developer.mozilla.org/ja/docs/Web/Security/Subresource_Integrity) (外部サイト) をご覧ください。\n※この値が正しく設定されない場合はブラウザがスクリプトの読み込みをブロックします。この場合、一般的なWebブラウザ(e.g. Google Chrome, Firefox)の開発者ツールのコンソールでエラーを確認できます。\n',
                examples: [
                  'sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC',
                ],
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
                examples: [
                  'sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC',
                ],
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
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppstoreV1ScriptTagsScriptTagIdJson: t.procedure
    .input(z.object({ scriptTagId: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
