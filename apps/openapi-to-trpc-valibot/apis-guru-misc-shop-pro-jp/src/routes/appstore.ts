import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const appstoreRouter = t.router({
  postAppstoreV1ApplicationChargesJson: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppstoreV1InstallationJson: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppstoreV1RecurringApplicationChargesRecurringApplicationChargeIdUsageChargesJson: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppstoreV1ScriptTagsJson: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppstoreV1ScriptTagsJson: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppstoreV1ScriptTagsScriptTagIdJson: t.procedure
    .input(v.object({ scriptTagId: v.pipe(v.number(), v.integer()) }))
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppstoreV1ScriptTagsScriptTagIdJson: t.procedure
    .input(
      v.object({
        scriptTagId: v.pipe(v.number(), v.integer()),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppstoreV1ScriptTagsScriptTagIdJson: t.procedure
    .input(v.object({ scriptTagId: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
