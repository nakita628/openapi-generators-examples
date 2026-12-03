import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const appstoreRouter = t.router({
  postAppstoreV1ApplicationChargesJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          application_charge: Schema.optionalKey(
            Schema.Struct({
              application_charge_source_id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'アプリ内課金ID',
                  jsonSchemaExamples: ['5S1DAG'],
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          application_charge: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: '課金ID',
                    jsonSchemaExamples: ['T21SUDG'],
                  }),
                ),
                make_date: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: '作成日時',
                    jsonSchemaExamples: [1465784944],
                  }),
                ),
                point: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'ポイント請求額(税抜)',
                    jsonSchemaExamples: [500],
                  }),
                ),
                update_date: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: '更新日時',
                    jsonSchemaExamples: [1494496809],
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['id', 'make_date', 'point', 'update_date'].includes(key),
                ),
              ),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppstoreV1InstallationJson: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'アンインストールしたショップオーナーのアカウントID',
              jsonSchemaExamples: ['PA00000000'],
            }),
          ),
          application_charge_source_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'プラン課金ID', jsonSchemaExamples: ['5S1DAG'] }),
          ),
          recurring_application_charge_id: Schema.optionalKey(
            Schema.String.annotate({
              description: '（買い切り以外の課金の場合）課金契約ID',
              jsonSchemaExamples: ['F3WQ1S'],
            }),
          ),
          uninstalled_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'アンインストール日時',
              jsonSchemaExamples: [1569920014],
            }),
          ),
          usage_charge: Schema.optionalKey(
            Schema.Struct({
              api_token: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'アンインストール後に従量課金APIを利用いただくために必要な情報',
                  jsonSchemaExamples: ['token'],
                }),
              ),
              closing_on: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'ポイント締め日',
                  jsonSchemaExamples: [1572598664],
                }),
              ),
            }).annotate({ description: '（従量課金の場合）従量課金アンインストール情報' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppstoreV1RecurringApplicationChargesRecurringApplicationChargeIdUsageChargesJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recurringApplicationChargeId: Schema.String,
          usage_charge: Schema.optionalKey(
            Schema.Struct({
              description: Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description:
                  '従量課金の発生理由。使用可能文字は ASCII, JIS X 0208, JIS X 0201, JIS X 0212に限ります。（[デベロッパー](https://developer.shop-pro.jp) ページに掲載される各アプリの「従量課金」一覧で登録内容を確認できます。カラーミーショップ側がこのパラメータを参照して課金の内容を確認することがあります。）',
                jsonSchemaExamples: ['2019/4 メール送信分'],
              }),
              point: Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'ポイント数（税抜）。100 円以上 100 万円以下が指定可能。このポイントに消費税を加算してショップオーナーに請求します。',
                jsonSchemaExamples: [100],
              }),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage_charge: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                description: Schema.optionalKey(
                  Schema.String.annotate({
                    description: '従量課金発生理由',
                    jsonSchemaExamples: ['2019/4 メール送信分'],
                  }),
                ),
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: '従量課金ID',
                    jsonSchemaExamples: ['X20SHDG'],
                  }),
                ),
                make_date: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: '作成日時',
                    jsonSchemaExamples: [1465784944],
                  }),
                ),
                point: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'ポイント請求額(税抜)',
                    jsonSchemaExamples: [100],
                  }),
                ),
                update_date: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: '更新日時',
                    jsonSchemaExamples: [1494496809],
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['description', 'id', 'make_date', 'point', 'update_date'].includes(key),
                ),
              ),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppstoreV1ScriptTagsJson: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          script_tags: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  account_id: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'アカウントID',
                      jsonSchemaExamples: ['PA12345678'],
                    }),
                  ),
                  display_scope: Schema.optionalKey(
                    Schema.Literals(['shop', 'thanks_page']).annotate({
                      description:
                        'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
                      jsonSchemaExamples: ['shop'],
                    }),
                  ),
                  id: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'スクリプトタグID',
                      jsonSchemaExamples: [1342332],
                    }),
                  ),
                  integrity: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'スクリプトファイルのハッシュ値（script tagのintegrity属性）',
                      jsonSchemaExamples: [
                        'sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC',
                      ],
                    }),
                  ),
                  make_date: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: '作成日時',
                      jsonSchemaExamples: [1465784944],
                    }),
                  ),
                  oauth_application_id: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'OAuthアプリケーションID',
                      jsonSchemaExamples: [12],
                    }),
                  ),
                  src: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'スクリプトURL',
                      jsonSchemaExamples: ['https://example.com/example.js'],
                    }),
                  ),
                  update_date: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: '更新日時',
                      jsonSchemaExamples: [1494496809],
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'account_id',
                      'display_scope',
                      'id',
                      'integrity',
                      'make_date',
                      'oauth_application_id',
                      'src',
                      'update_date',
                    ].includes(key),
                  ),
                ),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          script_tag: Schema.optionalKey(
            Schema.Struct({
              display_scope: Schema.optionalKey(
                Schema.Literals(['shop', 'thanks_page']).annotate({
                  description:
                    'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
                  jsonSchemaExamples: ['shop'],
                }),
              ),
              integrity: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'スクリプトのハッシュ値をBase64エンコードした値を設定します。この値はスクリプトタグのIntegrity属性値として利用されます。\n詳しくは [サブリソース完全性 - Web セキュリティ | MDN](https://developer.mozilla.org/ja/docs/Web/Security/Subresource_Integrity) (外部サイト) をご覧ください。\n※この値が正しく設定されない場合はブラウザがスクリプトの読み込みをブロックします。この場合、一般的なWebブラウザ(e.g. Google Chrome, Firefox)の開発者ツールのコンソールでエラーを確認できます。\n',
                  jsonSchemaExamples: [
                    'sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC',
                  ],
                }),
              ),
              src: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'スクリプトURL',
                  jsonSchemaExamples: ['https://example.com/example.js'],
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          script_tag: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                account_id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'アカウントID',
                    jsonSchemaExamples: ['PA12345678'],
                  }),
                ),
                display_scope: Schema.optionalKey(
                  Schema.Literals(['shop', 'thanks_page']).annotate({
                    description:
                      'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
                    jsonSchemaExamples: ['shop'],
                  }),
                ),
                id: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'スクリプトタグID',
                    jsonSchemaExamples: [1342332],
                  }),
                ),
                integrity: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'スクリプトファイルのハッシュ値（script tagのintegrity属性）',
                    jsonSchemaExamples: [
                      'sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC',
                    ],
                  }),
                ),
                make_date: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: '作成日時',
                    jsonSchemaExamples: [1465784944],
                  }),
                ),
                oauth_application_id: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'OAuthアプリケーションID',
                    jsonSchemaExamples: [12],
                  }),
                ),
                src: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'スクリプトURL',
                    jsonSchemaExamples: ['https://example.com/example.js'],
                  }),
                ),
                update_date: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: '更新日時',
                    jsonSchemaExamples: [1494496809],
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'account_id',
                    'display_scope',
                    'id',
                    'integrity',
                    'make_date',
                    'oauth_application_id',
                    'src',
                    'update_date',
                  ].includes(key),
                ),
              ),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppstoreV1ScriptTagsScriptTagIdJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ scriptTagId: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          script_tag: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                account_id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'アカウントID',
                    jsonSchemaExamples: ['PA12345678'],
                  }),
                ),
                display_scope: Schema.optionalKey(
                  Schema.Literals(['shop', 'thanks_page']).annotate({
                    description:
                      'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
                    jsonSchemaExamples: ['shop'],
                  }),
                ),
                id: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'スクリプトタグID',
                    jsonSchemaExamples: [1342332],
                  }),
                ),
                integrity: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'スクリプトファイルのハッシュ値（script tagのintegrity属性）',
                    jsonSchemaExamples: [
                      'sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC',
                    ],
                  }),
                ),
                make_date: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: '作成日時',
                    jsonSchemaExamples: [1465784944],
                  }),
                ),
                oauth_application_id: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'OAuthアプリケーションID',
                    jsonSchemaExamples: [12],
                  }),
                ),
                src: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'スクリプトURL',
                    jsonSchemaExamples: ['https://example.com/example.js'],
                  }),
                ),
                update_date: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: '更新日時',
                    jsonSchemaExamples: [1494496809],
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'account_id',
                    'display_scope',
                    'id',
                    'integrity',
                    'make_date',
                    'oauth_application_id',
                    'src',
                    'update_date',
                  ].includes(key),
                ),
              ),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppstoreV1ScriptTagsScriptTagIdJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scriptTagId: Schema.Number.check(Schema.isInt()),
          script_tag: Schema.optionalKey(
            Schema.Struct({
              display_scope: Schema.optionalKey(
                Schema.Literals(['shop', 'thanks_page']).annotate({
                  description:
                    'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
                  jsonSchemaExamples: ['shop'],
                }),
              ),
              integrity: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'スクリプトのハッシュ値をBase64エンコードした値を設定します。この値はスクリプトタグのIntegrity属性値として利用されます。\n詳しくは [サブリソース完全性 - Web セキュリティ | MDN](https://developer.mozilla.org/ja/docs/Web/Security/Subresource_Integrity) (外部サイト) をご覧ください。\n※この値が正しく設定されない場合はブラウザがスクリプトの読み込みをブロックします。この場合、一般的なWebブラウザ(e.g. Google Chrome, Firefox)の開発者ツールのコンソールでエラーを確認できます。\n',
                  jsonSchemaExamples: [
                    'sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC',
                  ],
                }),
              ),
              src: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'スクリプトURL',
                  jsonSchemaExamples: ['https://example.com/example.js'],
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          script_tag: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                account_id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'アカウントID',
                    jsonSchemaExamples: ['PA12345678'],
                  }),
                ),
                display_scope: Schema.optionalKey(
                  Schema.Literals(['shop', 'thanks_page']).annotate({
                    description:
                      'スクリプトを出力するページ\n- `shop`: ショップページ\n- `thanks_page`: 注文完了ページ\n',
                    jsonSchemaExamples: ['shop'],
                  }),
                ),
                id: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'スクリプトタグID',
                    jsonSchemaExamples: [1342332],
                  }),
                ),
                integrity: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'スクリプトファイルのハッシュ値（script tagのintegrity属性）',
                    jsonSchemaExamples: [
                      'sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC',
                    ],
                  }),
                ),
                make_date: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: '作成日時',
                    jsonSchemaExamples: [1465784944],
                  }),
                ),
                oauth_application_id: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'OAuthアプリケーションID',
                    jsonSchemaExamples: [12],
                  }),
                ),
                src: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'スクリプトURL',
                    jsonSchemaExamples: ['https://example.com/example.js'],
                  }),
                ),
                update_date: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: '更新日時',
                    jsonSchemaExamples: [1494496809],
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'account_id',
                    'display_scope',
                    'id',
                    'integrity',
                    'make_date',
                    'oauth_application_id',
                    'src',
                    'update_date',
                  ].includes(key),
                ),
              ),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppstoreV1ScriptTagsScriptTagIdJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ scriptTagId: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
