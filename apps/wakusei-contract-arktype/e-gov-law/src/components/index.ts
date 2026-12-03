import { type } from 'arktype'

export const AmendmentTypeSchema = type("'1' | '3' | '8'").describe(
  '改正種別\n  * `1`      - 新規\n  * `3`      - 被改正\n  * `8`      - 廃止',
)

export type AmendmentTypeSchema = typeof AmendmentTypeSchema.infer

export const AttachedFileSchema = type({
  'law_revision_id?': type('string').describe('法令ID'),
  'src?': type('string').describe('法令XML中のFig要素のsrc属性'),
  'updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('正誤等による更新日時'),
}).describe('添付ファイル情報\n')

export type AttachedFileSchema = typeof AttachedFileSchema.infer

export const AttachedFilesInfoSchema = type({
  'image_data?': type('string').describe(
    '添付ファイルデータ（添付ファイルをフォルダ名pictに収集し、フォルダ全体をZip形式で圧縮したファイルをBase64でエンコードした文字列）',
  ),
  'attached_files?': type(AttachedFileSchema).array().describe('添付ファイル一覧'),
}).describe('添付ファイル情報')

export type AttachedFilesInfoSchema = typeof AttachedFilesInfoSchema.infer

export const CategoryCdSchema = type
  .enumerated(
    '001',
    '002',
    '003',
    '004',
    '005',
    '006',
    '007',
    '008',
    '009',
    '010',
    '011',
    '012',
    '013',
    '014',
    '015',
    '016',
    '017',
    '018',
    '019',
    '020',
    '021',
    '022',
    '023',
    '024',
    '025',
    '026',
    '027',
    '028',
    '029',
    '030',
    '031',
    '032',
    '033',
    '034',
    '035',
    '036',
    '037',
    '038',
    '039',
    '040',
    '041',
    '042',
    '043',
    '044',
    '045',
    '046',
    '047',
    '048',
    '049',
    '050',
  )
  .describe(
    '事項別分類コード:<br>\n  * `001` - 憲法\n  * `002` - 刑事\n  * `003` - 財務通則\n  * `004` - 水産業\n  * `005` - 観光\n  * `006` - 国会\n  * `007` - 警察\n  * `008` - 国有財産\n  * `009` - 鉱業\n  * `010` - 郵務\n  * `011` - 行政組織\n  * `012` - 消防\n  * `013` - 国税\n  * `014` - 工業\n  * `015` - 電気通信\n  * `016` - 国家公務員\n  * `017` - 国土開発\n  * `018` - 事業\n  * `019` - 商業\n  * `020` - 労働\n  * `021` - 行政手続\n  * `022` - 土地\n  * `023` - 国債\n  * `024` - 金融・保険\n  * `025` - 環境保全\n  * `026` - 統計\n  * `027` - 都市計画\n  * `028` - 教育\n  * `029` - 外国為替・貿易\n  * `030` - 厚生\n  * `031` - 地方自治\n  * `032` - 道路\n  * `033` - 文化\n  * `034` - 陸運\n  * `035` - 社会福祉\n  * `036` - 地方財政\n  * `037` - 河川\n  * `038` - 産業通則\n  * `039` - 海運\n  * `040` - 社会保険\n  * `041` - 司法\n  * `042` - 災害対策\n  * `043` - 農業\n  * `044` - 航空\n  * `045` - 防衛\n  * `046` - 民事\n  * `047` - 建築・住宅\n  * `048` - 林業\n  * `049` - 貨物運送\n  * `050` - 外事',
  )

export type CategoryCdSchema = typeof CategoryCdSchema.infer

export const CurrentRevisionStatusSchema = type(
  "'CurrentEnforced' | 'UnEnforced' | 'PreviousEnforced' | 'Repeal'",
).describe(
  '履歴の状態:\n  * `CurrentEnforced`  - 現施行法令\n  * `UnEnforced`       - 未施行法令\n  * `PreviousEnforced` - 過去施行法令\n  * `Repeal`           - 廃止法令（廃止・失効・実効性喪失）',
)

export type CurrentRevisionStatusSchema = typeof CurrentRevisionStatusSchema.infer

export const ElmSchema = type('string').describe(
  '指定した法令XMLの要素に該当する法令本文を取得することができます。<br>\n* 要素を組み合わせる場合は、`-`（半角ハイフン）で要素を結合してください。<br>\n> （例：本則第１項 `MainProvision-Paragraph_1`）\n* 下記の表に要素毎の一覧と指定方法を記載しております。\n* 表に掲載している要素は一例であり、elmで取得可能な要素の詳細は<a href="https://laws.e-gov.go.jp/docs/" target="_blank">法令データ ドキュメンテーション</a>を参照してください。<br>\n\n<font color="red">\n補足：<br>\n&nbsp;&nbsp;指定した要素内に他要素がある場合は、他要素の情報も取得されます。<br>\n&nbsp;&nbsp;例えば、`MainProvision-Paragraph[1]`を指定した場合は、指定された`Paragraph`要素内に`FigStruct`要素が存在していると`FigStruct`情報も含めて取得されます。\n</font>\n\n<table bgcolor="white" border="1">\n     <tr bgcolor="#DDFFFF">\n       <th width="20%">法令XML要素</th>\n       <th width="20%">要素の意味</th>\n       <th width="20%">指定例</th>\n     </tr>\n     <tr>\n       <td>&nbsp; LawNum </td>\n       <td>&nbsp; 法令番号 </td>\n       <td>&nbsp; LawNum[1]</td>\n     </tr>\n     <tr>\n       <td>&nbsp; LawTitle </td>\n       <td>&nbsp; 題名 </td>\n       <td>&nbsp; LawTitle[1]</td>\n     </tr>\n     <tr>\n       <td>&nbsp; EnactStatement </td>\n       <td>&nbsp; 制定文 </td>\n       <td>&nbsp; EnactStatement[1] </td>\n     </tr>\n     <tr>\n       <td>&nbsp; TOC </td>\n       <td>&nbsp; 目次 </td>\n       <td>&nbsp; TOC[1] </td>\n     </tr>\n     <tr>\n       <td>&nbsp; Preamble </td>\n       <td>&nbsp; 前文 </td>\n       <td>&nbsp; Preamble[1] </td>\n     </tr>\n     <tr>\n       <td>&nbsp; MainProvision </td>\n       <td>&nbsp; 本則 </td>\n       <td>&nbsp; MainProvision[1] </td>\n     </tr>\n     <tr>\n       <td>&nbsp; Part </td>\n       <td>&nbsp; 編 </td>\n       <td>&nbsp; Part_1 </td>\n     </tr>\n     <tr>\n       <td>&nbsp; Chapter </td>\n       <td>&nbsp; 章 </td>\n       <td>&nbsp; Chapter_1 </td>\n     </tr>\n     <tr>\n       <td>&nbsp; Section </td>\n       <td>&nbsp; 節 </td>\n       <td>&nbsp; Section_1 </td>\n     </tr>\n     <tr>\n       <td>&nbsp; Subsection </td>\n       <td>&nbsp; 款 </td>\n       <td>&nbsp; Subsection_1 </td>\n     </tr>\n     <tr>\n       <td>&nbsp; Division </td>\n       <td>&nbsp; 目 </td>\n       <td>&nbsp; Division_1 </td>\n     </tr>\n     <tr>\n       <td>&nbsp; Article </td>\n       <td>&nbsp; 条 </td>\n       <td>&nbsp; Article_1 </td>\n     </tr>\n     <tr>\n       <td>&nbsp; Paragraph </td>\n       <td>&nbsp; 項 </td>\n       <td>&nbsp; Paragraph_1 </td>\n     </tr>\n     <tr>\n       <td>&nbsp; Item </td>\n       <td>&nbsp; 号 </td>\n       <td>&nbsp; Item_1 </td>\n     </tr>\n     <tr>\n       <td>&nbsp; Subitem1 </td>\n       <td>&nbsp; 号細分 </td>\n       <td>&nbsp; Subitem1_1 </td>\n     </tr>\n     <tr>\n       <td>&nbsp; SupplProvision </td>\n       <td>&nbsp; 附則 </td>\n       <td>&nbsp; SupplProvision[1] </td>\n     </tr>\n     <tr>\n       <td>&nbsp; AppdxTable </td>\n       <td>&nbsp; 別表 </td>\n       <td>&nbsp; AppdxTable[1] </td>\n     </tr>\n     <tr>\n       <td>&nbsp; AppdxStyle </td>\n       <td>&nbsp; 別記様式 </td>\n       <td>&nbsp; AppdxStyle[1] </td>\n     </tr>\n     <tr>\n       <td>&nbsp; AppdxFormat </td>\n       <td>&nbsp; 別記書式 </td>\n       <td>&nbsp; AppdxFormat[1] </td>\n     </tr>\n     <tr>\n       <td>&nbsp; Appdx </td>\n       <td>&nbsp; 付録 </td>\n       <td>&nbsp; Appdx[1] </td>\n     </tr>\n     <tr>\n       <td>&nbsp; AppdxFig </td>\n       <td>&nbsp; 別図 </td>\n       <td>&nbsp; AppdxFig[1] </td>\n     </tr>\n   </table>\n',
)

export type ElmSchema = typeof ElmSchema.infer

export const ErrorInfoSchema = type({
  'code?': type('string').describe('エラーコード<br>\n'),
  'message?': type('string').describe('エラーメッセージ'),
}).describe('エラー情報')

export type ErrorInfoSchema = typeof ErrorInfoSchema.infer

export const FileTypeSchema = type("'xml' | 'json' | 'html' | 'rtf' | 'docx'").describe(
  'ファイル種別:\n  * `xml`         - XML\n  * `json`        - JSON\n  * `html`        - HTML\n  * `rtf`         - RTF\n  * `docx`        - DOCX',
)

export type FileTypeSchema = typeof FileTypeSchema.infer

export const LawTypeSchema = type(
  "'Constitution' | 'Act' | 'CabinetOrder' | 'ImperialOrder' | 'MinisterialOrdinance' | 'Rule' | 'Misc'",
).describe(
  '法令種別:\n  * `Constitution`         - 憲法\n  * `Act`                  - 法律\n  * `CabinetOrder`         - 政令\n  * `ImperialOrder`        - 勅令\n  * `MinisterialOrdinance` - 府省令\n  * `Rule`                 - 規則\n  * `Misc`                 - その他',
)

export type LawTypeSchema = typeof LawTypeSchema.infer

export const LawNumEraSchema = type("'Meiji' | 'Taisho' | 'Showa' | 'Heisei' | 'Reiwa'").describe(
  '法令番号の元号',
)

export type LawNumEraSchema = typeof LawNumEraSchema.infer

export const LawNumTypeSchema = type(
  "'Constitution' | 'Act' | 'CabinetOrder' | 'ImperialOrder' | 'MinisterialOrdinance' | 'Rule' | 'Misc'",
).describe(
  '法令番号の法令種別:\n  * `Constitution`         - 憲法\n  * `Act`                  - 法律\n  * `CabinetOrder`         - 政令\n  * `ImperialOrder`        - 勅令\n  * `MinisterialOrdinance` - 府省令\n  * `Rule`                 - 規則\n  * `Misc`                 - その他',
)

export type LawNumTypeSchema = typeof LawNumTypeSchema.infer

export const LawInfoSchema = type({
  'law_type?': LawTypeSchema.describe('法令種別'),
  'law_id?': type('string').describe('法令ID'),
  'law_num?': type('string').describe('法令番号'),
  'law_num_era?': LawNumEraSchema.describe('法令番号の元号'),
  'law_num_year?': type('number.integer').describe('法令番号の年'),
  'law_num_type?': LawNumTypeSchema.describe('法令番号の法令種別'),
  'law_num_num?': type('string').describe('法令番号の号数'),
  'promulgation_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('公布日'),
}).describe('履歴に依存しない法令（法令IDで特定される法令）のメタ情報')

export type LawInfoSchema = typeof LawInfoSchema.infer

export const RepealStatusSchema = type(
  "'None' | 'Repeal' | 'Expire' | 'Suspend' | 'LossOfEffectiveness'",
).describe(
  '廃止等の状態:\n  * `None`                - 廃止・失効等の状態なし\n  * `Repeal`              - 廃止\n  * `Expire`              - 失効\n  * `Suspend`             - 停止\n  * `LossOfEffectiveness` - 実効性喪失',
)

export type RepealStatusSchema = typeof RepealStatusSchema.infer

export const MissionSchema = type("'New' | 'Partial'").describe(
  '新規制定又は被改正法令（`New`）・一部改正法令（`Partial`）\n  * `New`      - 新規制定\n  * `Partial`  - 一部改正',
)

export type MissionSchema = typeof MissionSchema.infer

export const RevisionInfoSchema = type({
  'law_revision_id?': type('string').describe('法令履歴ID'),
  'law_type?': LawTypeSchema.describe('法令種別'),
  'law_title?': type('string').describe('法令名'),
  'law_title_kana?': type('string').describe('法令名読み'),
  'abbrev?': type('string').describe('法令略称'),
  'category?': type('string').describe('法令分野分類'),
  'updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('正誤等による更新日時'),
  'amendment_promulgate_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('改正法令公布日'),
  'amendment_enforcement_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('改正法令施行期日（この履歴に対応する改正の施行期日）'),
  'amendment_enforcement_comment?': type('string').describe(
    '施行期日規定等の参考情報（この履歴に対応する改正の施行期日）',
  ),
  'amendment_scheduled_enforcement_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('擬似的な施行期日（実際の施行期日とは限らない）（この履歴に対応する改正の施行期日）'),
  'amendment_law_id?': type('string').describe('改正法令の法令ID（この履歴に対応する改正法令）'),
  'amendment_law_title?': type('string').describe('改正法令名'),
  'amendment_law_title_kana?': type('string').describe('改正法令名読み'),
  'amendment_law_num?': type('string').describe('改正法令番号'),
  'amendment_type?': AmendmentTypeSchema.describe('改正種別'),
  'repeal_status?': RepealStatusSchema.describe('廃止等の状態'),
  'repeal_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('廃止日'),
  'remain_in_force?': type('boolean | null').describe(
    '廃止後の効力（`true`:廃止後でも効力を有するもの / `false`:廃止後に効力を有しないもの）',
  ),
  'mission?': MissionSchema.describe('新規制定又は被改正法令（`New`）・一部改正法令（`Partial`）'),
  'current_revision_status?': CurrentRevisionStatusSchema.describe('履歴の状態'),
}).describe('法令の履歴に関する情報')

export type RevisionInfoSchema = typeof RevisionInfoSchema.infer

export const KeywordResponseSchema = type({
  'total_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('指定`keyword`でヒットした総件数'),
  'sentence_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('レスポンス単位で表示した`sentences`数の総和'),
  'next_offset?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('次指定する`offset`値。末尾まで取得が完了した場合はnull'),
  'items?': type(
    type({
      'law_info?': LawInfoSchema,
      'revision_info?': RevisionInfoSchema,
      'sentences?': type(
        type({
          'position?': ElmSchema.describe('検索ヒットの場所'),
          'text?': type('string').describe(
            '条文内容です。ハイライト箇所は`<span>`タグで囲まれます。XMLでのレスポンスの場合、タグはエスケープされることにご注意ください。',
          ),
        }).describe('添付ファイル情報'),
      )
        .array()
        .describe('検索ヒット箇所一覧'),
    }),
  )
    .array()
    .describe(
      '法令ID単位の情報リスト<br>\n* `revision_info` - 指定時点において効力を持つ版のメタ情報\n',
    ),
  count: 'unknown',
}).describe('キーワード検索APIレスポンス')

export type KeywordResponseSchema = typeof KeywordResponseSchema.infer

export const LawDataResponseSchema = type({
  'attached_files_info?': AttachedFilesInfoSchema,
  'law_info?': LawInfoSchema,
  'revision_info?': RevisionInfoSchema,
  'law_full_text?': type(
    type({}).describe(
      '- `law_full_text_format`と`response_format`が`json`の場合、JSON形式で返却します。\n- <a target="_blank" href="/api/2/swagger-ui/lawapi-v2-json-light-schema.yaml" rel="noopener noreferrer" class="link"><span class="url"> lawapi-v2-json-light-schema.yaml</span></a>に、JSON（簡易版）のLawスキーマ配下のスキーマ定義が記載されております。\n\n>> ### JSON（詳細版）\n>>> <pre><code>{\n&nbsp;&nbsp;"tag": "Law",  ①\n&nbsp;&nbsp;"attr": {\n&nbsp;&nbsp;&nbsp;&nbsp;"LawId": "123AC0000000001",  ②\n&nbsp;&nbsp;&nbsp;&nbsp;"LawType": "Act"  ③\n&nbsp;&nbsp;},\n&nbsp;&nbsp;"children": [\n&nbsp;&nbsp;&nbsp;&nbsp;{\n&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;"tag": "LawBody",  ④\n&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;"attr": {\n&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;},\n&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;"children": [\n&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{\n&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;"tag": "LawTitle",  ⑤\n&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;"attr": {\n&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;"AbbrKanaSeion": ""  ⑥\n&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;},\n&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;"children": [\n&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;"保管金規則"  ⑦\n&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;]\n&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;}\n&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;]\n&nbsp;&nbsp;&nbsp;&nbsp;}\n&nbsp;&nbsp;]\n}</code></pre>\n\n\n>> ### JSON（簡易版）\n>>> <pre><code>{\n&nbsp;&nbsp;"Law": {  ①\n&nbsp;&nbsp;&nbsp;&nbsp;"LawBody": {  ④\n&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;"LawTitle": "保管金規則"  ⑤ ⑦\n&nbsp;&nbsp;&nbsp;&nbsp;}\n&nbsp;&nbsp;}\n}</code></pre>\n\n\n<br><br>\n`law_full_text_format`と`response_format`が`xml`の場合、XML形式で返却します。<br>\n\n\n>> ### XML\n>>> <pre><code>&nbsp;①  ②                      ③\n&lt;Law LawId="123AC0000000001" LawType="Act"&gt;\n&nbsp;&nbsp;&nbsp;④\n&nbsp;&nbsp;&lt;LawBody&gt;\n&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;⑤       ⑥               ⑦\n&nbsp;&nbsp;&nbsp;&nbsp;&lt;LawTitle AbbrKanaSeion=""&gt;保管金規則&lt;/LawTitle&gt;\n&nbsp;&nbsp;&lt;/LawBody&gt;\n&lt;/Law&gt;</code></pre>\n',
    ),
  )
    .or(
      type('string').describe(
        '<br>\n`law_full_text_format`と`response_format`が異なる場合、Base64でエンコードして返却します。\n\n\n>> ### Base64形式例\n>>><pre><code>"PFBhcmFncmFwaCBIaWRlPSJmYWxzZSIgTnVtPSIxIiBPbGRTdHlsZT0iZmFsc2UiPgogICAgICAgICAgPFBhcmFncmFwaE51bS8+CiAgICAgICAgICA8UGFyYWdyYXBoU2VudGVuY2U+CiAgICAgICAgICAgIDxTZW50ZW5jZSBXcml0aW5nTW9kZT0idmVydGljYWwiPuWbveaXl+OBr+OAgeaXpeeroOaXl+OBqOOBmeOCi+OAgjwvU2VudGVuY2U+CiAgICAgICAgICA8L1BhcmFncmFwaFNlbnRlbmNlPgogICAgICAgIDwvUGFyYWdyYXBoPg=="</code></pre>\n',
      ),
    )
    .describe(
      '法令本文<br><br>\n  * `law_full_text_format`と`response_format`の指定方法によって、レスポンス形式が変化します。<br><br>\n  * データ構造の詳細は<a href="https://laws.e-gov.go.jp/docs/" target="_blank">法令データ ドキュメンテーション</a>を参照してください。<br><br>\n  * JSON（詳細版）形式、JSON（簡易版）形式とXML形式の各要素は、丸数字で対応関係を表現しています。<br><br>\n  * JSON（詳細版）形式では、`children`オブジェクトでXML形式の階層構造を表現しています。<br><br>\n',
    ),
}).describe('法令本文取得APIレスポンス')

export type LawDataResponseSchema = typeof LawDataResponseSchema.infer

export const LawRevisionsResponseSchema = type({
  law_info: LawInfoSchema,
  revisions: type(RevisionInfoSchema).array().describe('版一覧'),
}).describe('法令履歴一覧取得APIレスポンス')

export type LawRevisionsResponseSchema = typeof LawRevisionsResponseSchema.infer

export const LawsResponseSchema = type({
  'total_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      '取得件数の上限（`limit`）、何件目から取得するか（`offset`）適用前のリストに含まれる項目数（検索条件にマッチした全件数）',
    ),
  count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      '返却するリスト（取得件数の上限（`limit`）、何件目から取得するか（`offset`）適用後）に含まれる項目数',
    ),
  'next_offset?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('次の何件目から取得するか（`offset`）。末尾まで取得が完了した場合はnull'),
  'laws?': type(
    type({
      'law_info?': LawInfoSchema.describe('改正履歴に依存しない法令情報'),
      'revision_info?': RevisionInfoSchema.describe('取得した改正履歴における法令情報'),
      'current_revision_info?': RevisionInfoSchema.describe(
        '最新の履歴における法令情報<br>法令の時点（`asof`）に依存しない現在以前の最新のリビジョン',
      ),
    }),
  )
    .array()
    .describe('法令ID単位の法令情報'),
}).describe('法令一覧取得API レスポンス')

export type LawsResponseSchema = typeof LawsResponseSchema.infer

export const ResponseFormatSchema = type("'json' | 'xml'").describe(
  'レスポンス形式（`json` 又は `xml`）',
)

export type ResponseFormatSchema = typeof ResponseFormatSchema.infer
