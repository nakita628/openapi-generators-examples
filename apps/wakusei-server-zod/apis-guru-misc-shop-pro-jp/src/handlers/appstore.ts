import { os } from '@orpc/server'
import * as z from 'zod'

export const postAppstoreV1ApplicationChargesJson = os
  .route({
    method: 'POST',
    path: '/appstore/v1/application_charges.json',
    tags: ['application_charge'],
    summary: 'アプリ内課金データの作成',
    description:
      '「アプリ内課金」はすでにインストール済みのアプリ上において、利用者が追加の買い切りによる課金によって新たなアプリ内の機能を提供される場合などに、利用者へ買い切りの課金分の請求を行うための課金形式です。\n\nこの課金はプラン課金の情報に紐付かないため、リクエストされたタイミングで課金データが作成されます。また、同一のアプリ内課金IDで同じ利用者へ複数回請求を行うことも可能です。\n\nただし、アプリの基本機能として提供しているサービスを利用した量やその頻度などに伴って毎月異なった額の請求を行うような課金については、プラン課金の「従量による課金」の機能を使って請求を行う必要があります。\n',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAppstoreV1InstallationJson = os
  .route({
    method: 'DELETE',
    path: '/appstore/v1/installation.json',
    tags: ['uninstallation'],
    summary: 'アプリストアアプリのアンインストール',
    description:
      'このAPIは OAuth のアクセストークンに紐付くアプリケーションをショップから削除します。\nこのAPIを利用した場合、ショップオーナーがアンインストールした場合と異なり、アンインストールフックは実行されません。\n代わりにアンインストールフックで通知される情報は、このAPIのレスポンスに含まれています。\n\nアンインストール時の注意点については、[アプリのアンインストール](https://app.shop-pro.jp/open_api#section/API/アプリのインストール)を参照して下さい。\n',
    successDescription: 'アンインストール成功',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppstoreV1RecurringApplicationChargesRecurringApplicationChargeIdUsageChargesJson =
  os
    .route({
      method: 'POST',
      path: '/appstore/v1/recurring_application_charges/{recurringApplicationChargeId}/usage_charges.json',
      tags: ['application_charge'],
      summary: '従量課金データの作成',
      description:
        'アプリ内で基本機能が利用された頻度に伴って毎月の請求が変動するようなアプリの場合は「従量課金」を使って利用者に変動分の請求を行うことができます。\n※無料お試し期間中のショップに対しては従量課金データを作成できません。\n',
      successStatus: 201,
    })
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppstoreV1ScriptTagsJson = os
  .route({
    method: 'GET',
    path: '/appstore/v1/script_tags.json',
    tags: ['script'],
    summary: 'スクリプトタグの取得',
  })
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

export const postAppstoreV1ScriptTagsJson = os
  .route({
    method: 'POST',
    path: '/appstore/v1/script_tags.json',
    tags: ['script'],
    summary: 'スクリプトタグの作成',
  })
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
              examples: ['sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC'],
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
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppstoreV1ScriptTagsScriptTagIdJson = os
  .route({
    method: 'GET',
    path: '/appstore/v1/script_tags/{scriptTagId}.json',
    tags: ['script'],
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
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAppstoreV1ScriptTagsScriptTagIdJson = os
  .route({
    method: 'PUT',
    path: '/appstore/v1/script_tags/{scriptTagId}.json',
    tags: ['script'],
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
              examples: ['sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC'],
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
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAppstoreV1ScriptTagsScriptTagIdJson = os
  .route({
    method: 'DELETE',
    path: '/appstore/v1/script_tags/{scriptTagId}.json',
    tags: ['script'],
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
