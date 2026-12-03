import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  postAppstoreV1ApplicationChargesJson: oc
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
      v.partial(
        v.object({
          application_charge: v.partial(
            v.object({
              application_charge_source_id: v.pipe(
                v.string(),
                v.description('アプリ内課金ID'),
                v.metadata({ examples: ['5S1DAG'] }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          application_charge: v.partial(
            v.strictObject({
              id: v.pipe(
                v.string(),
                v.description('課金ID'),
                v.metadata({ examples: ['T21SUDG'] }),
              ),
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
          ),
        }),
      ),
    ),
  deleteAppstoreV1InstallationJson: oc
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
      v.partial(
        v.object({
          account_id: v.pipe(
            v.string(),
            v.description('アンインストールしたショップオーナーのアカウントID'),
            v.metadata({ examples: ['PA00000000'] }),
          ),
          application_charge_source_id: v.pipe(
            v.string(),
            v.description('プラン課金ID'),
            v.metadata({ examples: ['5S1DAG'] }),
          ),
          recurring_application_charge_id: v.pipe(
            v.string(),
            v.description('（買い切り以外の課金の場合）課金契約ID'),
            v.metadata({ examples: ['F3WQ1S'] }),
          ),
          uninstalled_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('アンインストール日時'),
            v.metadata({ examples: [1569920014] }),
          ),
          usage_charge: v.pipe(
            v.partial(
              v.object({
                api_token: v.pipe(
                  v.string(),
                  v.description('アンインストール後に従量課金APIを利用いただくために必要な情報'),
                  v.metadata({ examples: ['token'] }),
                ),
                closing_on: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('ポイント締め日'),
                  v.metadata({ examples: [1572598664] }),
                ),
              }),
            ),
            v.description('（従量課金の場合）従量課金アンインストール情報'),
          ),
        }),
      ),
    ),
  postAppstoreV1RecurringApplicationChargesRecurringApplicationChargeIdUsageChargesJson: oc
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
      v.object({
        recurringApplicationChargeId: v.string(),
        usage_charge: v.optional(
          v.object({
            description: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description(
                '従量課金の発生理由。使用可能文字は ASCII, JIS X 0208, JIS X 0201, JIS X 0212に限ります。（[デベロッパー](https://developer.shop-pro.jp) ページに掲載される各アプリの「従量課金」一覧で登録内容を確認できます。カラーミーショップ側がこのパラメータを参照して課金の内容を確認することがあります。）',
              ),
              v.metadata({ examples: ['2019/4 メール送信分'] }),
            ),
            point: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'ポイント数（税抜）。100 円以上 100 万円以下が指定可能。このポイントに消費税を加算してショップオーナーに請求します。',
              ),
              v.metadata({ examples: [100] }),
            ),
          }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          usage_charge: v.partial(
            v.strictObject({
              description: v.pipe(
                v.string(),
                v.description('従量課金発生理由'),
                v.metadata({ examples: ['2019/4 メール送信分'] }),
              ),
              id: v.pipe(
                v.string(),
                v.description('従量課金ID'),
                v.metadata({ examples: ['X20SHDG'] }),
              ),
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
          ),
        }),
      ),
    ),
  getAppstoreV1ScriptTagsJson: oc
    .route({
      method: 'GET',
      path: '/appstore/v1/script_tags.json',
      tags: ['script'],
      summary: 'スクリプトタグの取得',
    })
    .output(
      v.partial(
        v.object({
          script_tags: v.array(
            v.partial(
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
                    examples: [
                      'sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC',
                    ],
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
            ),
          ),
        }),
      ),
    ),
  postAppstoreV1ScriptTagsJson: oc
    .route({
      method: 'POST',
      path: '/appstore/v1/script_tags.json',
      tags: ['script'],
      summary: 'スクリプトタグの作成',
    })
    .input(
      v.partial(
        v.object({
          script_tag: v.partial(
            v.object({
              display_scope: v.pipe(
                v.picklist(['shop', 'thanks_page']),
                v.description(
                  'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
                ),
                v.metadata({ examples: ['shop'] }),
              ),
              integrity: v.pipe(
                v.string(),
                v.description(
                  'スクリプトのハッシュ値をBase64エンコードした値を設定します。この値はスクリプトタグのIntegrity属性値として利用されます。\n詳しくは [サブリソース完全性 - Web セキュリティ | MDN](https://developer.mozilla.org/ja/docs/Web/Security/Subresource_Integrity) (外部サイト) をご覧ください。\n※この値が正しく設定されない場合はブラウザがスクリプトの読み込みをブロックします。この場合、一般的なWebブラウザ(e.g. Google Chrome, Firefox)の開発者ツールのコンソールでエラーを確認できます。\n',
                ),
                v.metadata({
                  examples: [
                    'sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC',
                  ],
                }),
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
                  examples: [
                    'sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC',
                  ],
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
          ),
        }),
      ),
    ),
  getAppstoreV1ScriptTagsScriptTagIdJson: oc
    .route({
      method: 'GET',
      path: '/appstore/v1/script_tags/{scriptTagId}.json',
      tags: ['script'],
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
                  examples: [
                    'sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC',
                  ],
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
          ),
        }),
      ),
    ),
  putAppstoreV1ScriptTagsScriptTagIdJson: oc
    .route({
      method: 'PUT',
      path: '/appstore/v1/script_tags/{scriptTagId}.json',
      tags: ['script'],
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
                v.picklist(['shop', 'thanks_page']),
                v.description(
                  'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
                ),
                v.metadata({ examples: ['shop'] }),
              ),
              integrity: v.pipe(
                v.string(),
                v.description(
                  'スクリプトのハッシュ値をBase64エンコードした値を設定します。この値はスクリプトタグのIntegrity属性値として利用されます。\n詳しくは [サブリソース完全性 - Web セキュリティ | MDN](https://developer.mozilla.org/ja/docs/Web/Security/Subresource_Integrity) (外部サイト) をご覧ください。\n※この値が正しく設定されない場合はブラウザがスクリプトの読み込みをブロックします。この場合、一般的なWebブラウザ(e.g. Google Chrome, Firefox)の開発者ツールのコンソールでエラーを確認できます。\n',
                ),
                v.metadata({
                  examples: [
                    'sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC',
                  ],
                }),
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
                  examples: [
                    'sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC',
                  ],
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
          ),
        }),
      ),
    ),
  deleteAppstoreV1ScriptTagsScriptTagIdJson: oc
    .route({
      method: 'DELETE',
      path: '/appstore/v1/script_tags/{scriptTagId}.json',
      tags: ['script'],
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
    ),
  getV1InlineScriptTagsJson: oc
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
    ),
  postV1InlineScriptTagsJson: oc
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
    ),
  getV1InlineScriptTagsInlineScriptTagIdJson: oc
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
    ),
  putV1InlineScriptTagsInlineScriptTagIdJson: oc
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
    ),
  deleteV1InlineScriptTagsInlineScriptTagIdJson: oc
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
    ),
  getV1ScriptTagsJson: oc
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
    ),
  postV1ScriptTagsJson: oc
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
    ),
  getV1ScriptTagsScriptTagIdJson: oc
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
    ),
  putV1ScriptTagsScriptTagIdJson: oc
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
    ),
  deleteV1ScriptTagsScriptTagIdJson: oc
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
    ),
}
