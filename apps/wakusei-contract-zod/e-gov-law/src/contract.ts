import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AmendmentTypeSchema,
  CategoryCdSchema,
  CurrentRevisionStatusSchema,
  ElmSchema,
  FileTypeSchema,
  KeywordResponseSchema,
  LawDataResponseSchema,
  LawNumEraSchema,
  LawNumTypeSchema,
  LawRevisionsResponseSchema,
  LawTypeSchema,
  LawsResponseSchema,
  MissionSchema,
  RepealStatusSchema,
  ResponseFormatSchema,
} from './components'

export const contract = {
  getLaws: oc
    .route({
      method: 'GET',
      path: '/laws',
      tags: ['laws-api'],
      summary: '法令一覧取得API',
      description:
        '## 概要\n> &nbsp;&nbsp;指定条件に該当する法令データが返却されます。<br>\n> &nbsp;&nbsp;例えば、法令名（`law_title`）を指定した場合、指定した法令名を含む法令データが返却されます。<br>\n> &nbsp;&nbsp;法令種別（`law_type`）を指定した場合、指定した法令種別の法令データが返却されます。<br>\n> &nbsp;&nbsp;指定必須のパラメータはありません。また、全パラメータを組み合わせる必要もありません。<br>\n> &nbsp;&nbsp;必要なパラメータを組み合わせて法令データを取得することができます。<br>\n\n\n## 補足事項\n> &nbsp;&nbsp;本エンドポイントは、指定条件に該当するデータを`laws`に格納します。<br>\n> &nbsp;&nbsp;`laws`配下に格納されるデータの解説は以下のとおりです。<br>\n\n> * `law_info`\n>> &nbsp;&nbsp;&nbsp;法令番号（`law_num`）や公布日（`promulgation_date`）等、改正履歴に依存しないデータが格納されます。\n<br>\n\n> * `revision_info`\n>> &nbsp;&nbsp;&nbsp;改正後の法令名（`law_title`）や改正法令公布日（`amendment_promulgate_date`）等、改正履歴に依存するデータが格納されます。<br>\n>> &nbsp;&nbsp;&nbsp;法令の時点（`asof`）を指定した場合はその時点で最新の改正履歴を格納します。<br>\n\n> * `current_revision_info`\n>>  &nbsp;&nbsp;&nbsp;法令の時点（`asof`）等の指定にかかわらず、現時点で最新の改正履歴を格納します。<br>\n',
      successDescription: '200 リクエスト処理、レスポンス処理が正しく行えた時',
    })
    .input(
      z.object({
        law_id: z.string().exactOptional(),
        law_num: z.string().exactOptional(),
        law_num_era: LawNumEraSchema.exactOptional(),
        law_num_num: z.string().exactOptional(),
        law_num_type: LawNumTypeSchema.exactOptional(),
        law_num_year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        law_title: z.string().exactOptional(),
        law_title_kana: z.string().exactOptional(),
        law_type: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(LawTypeSchema),
            ),
          )
          .exactOptional(),
        amendment_law_id: z.string().exactOptional(),
        asof: z.iso.date().exactOptional(),
        category_cd: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CategoryCdSchema),
            ),
          )
          .exactOptional(),
        mission: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(MissionSchema),
            ),
          )
          .exactOptional(),
        omit_current_revision_info: z.stringbool().exactOptional(),
        promulgation_date_from: z.iso.date().exactOptional(),
        promulgation_date_to: z.iso.date().exactOptional(),
        repeal_status: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(RepealStatusSchema),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        order: z.string().exactOptional(),
        response_format: z
          .preprocess((val) => (val === 'null' ? null : val), ResponseFormatSchema.nullable())
          .exactOptional(),
      }),
    )
    .output(LawsResponseSchema),
  getLawRevisionsLawIdOrNum: oc
    .route({
      method: 'GET',
      path: '/law_revisions/{law_id_or_num}',
      tags: ['laws-api'],
      summary: '法令履歴一覧取得API',
      description:
        '## 概要\n> &nbsp;&nbsp;法令ID（`law_id`）又は法令番号（`law_num`）を指定必須として、指定した法令の改正履歴が返却されます。<br>\n> &nbsp;&nbsp;改正履歴は`revisions`配下に格納されており、上から法令履歴ID（`law_revision_id`）が新しい順で改正履歴が返却されます。<br>\n> &nbsp;&nbsp;指定任意のパラメータと組み合わせることで、返却データを絞り込むことができます。<br>\n\n## 補足事項\n> &nbsp;&nbsp;本エンドポイントで返却されるデータの解説は以下のとおりです。<br>\n\n> * `law_info`\n>> &nbsp;&nbsp;&nbsp;法令番号（`law_num`）や公布日（`promulgation_date`）等、改正履歴に依存しない法令データが格納されます。\n\n> * `revisions`\n>> &nbsp;&nbsp;&nbsp;改正後の法令名（`law_title`）や改正法令公布日（`amendment_promulgate_date`）等、改正履歴に依存する法令データが格納されます。<br>\n',
      successDescription: '200 リクエスト処理、レスポンス処理が正しく行えた時',
    })
    .input(
      z.object({
        law_id_or_num: z.string(),
        law_title: z.string().exactOptional(),
        law_title_kana: z.string().exactOptional(),
        amendment_date_from: z.iso.date().exactOptional(),
        amendment_date_to: z.iso.date().exactOptional(),
        amendment_law_id: z.string().exactOptional(),
        amendment_law_num: z.string().exactOptional(),
        amendment_law_title: z.string().exactOptional(),
        amendment_law_title_kana: z.string().exactOptional(),
        amendment_promulgate_date_from: z.iso.date().exactOptional(),
        amendment_promulgate_date_to: z.iso.date().exactOptional(),
        amendment_type: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(AmendmentTypeSchema),
            ),
          )
          .exactOptional(),
        category_cd: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CategoryCdSchema),
            ),
          )
          .exactOptional(),
        current_revision_status: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CurrentRevisionStatusSchema),
            ),
          )
          .exactOptional(),
        mission: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(MissionSchema),
            ),
          )
          .exactOptional(),
        remain_in_force: z.stringbool().exactOptional(),
        repeal_date_from: z.iso.date().exactOptional(),
        repeal_date_to: z.iso.date().exactOptional(),
        repeal_status: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(RepealStatusSchema),
            ),
          )
          .exactOptional(),
        updated_from: z.iso.date().exactOptional(),
        updated_to: z.iso.date().exactOptional(),
        response_format: z
          .preprocess((val) => (val === 'null' ? null : val), ResponseFormatSchema.nullable())
          .exactOptional(),
      }),
    )
    .output(LawRevisionsResponseSchema),
  getLawDataLawIdOrNumOrRevisionId: oc
    .route({
      method: 'GET',
      path: '/law_data/{law_id_or_num_or_revision_id}',
      tags: ['laws-api'],
      summary: '法令本文取得API',
      description:
        '## 概要\n> &nbsp;&nbsp;法令ID（`law_id`）、法令番号（`law_num`）、法令履歴ID（`law_revision_id`）のいずれかを指定必須として、指定した法令の本文を取得します。<br>\n> * &nbsp;&nbsp;法令ID（`law_id`）、法令番号（`law_num`）を指定した場合は、現時点で最新のリビジョンの本文を取得します。<br>\n> * &nbsp;&nbsp;法令履歴ID（`law_revision_id`）を指定した場合は、該当するリビジョンの本文を取得します。<br>\n> * &nbsp;&nbsp;上記の指定必須のパラメータがわからない場合は、法令一覧取得APIで法令名（`law_title`）等を指定してパラメータを調べてください。\n\n>&nbsp;&nbsp;<font color="red"><b>注意：</b><br>\n>&nbsp;&nbsp;法令本文のデータサイズが大きい場合、エラーが発生することがあります。<br>\n>&nbsp;&nbsp;エラーが発生した場合は、SwaggerUI以外（Microsoft EdgeやGoogle Chromeといったブラウザで法令APIのURLを直接指定等）で実行してください。</font>\n\n\n## 補足事項\n> &nbsp;&nbsp;本エンドポイントで返却されるデータの解説は以下のとおりです。<br>\n\n> * `attached_files_info`\n>>&nbsp;&nbsp;添付ファイルに関するデータが格納されます。\n\n\n> * `law_info`\n>>&nbsp;&nbsp;法令番号（`law_num`）や公布日（`promulgation_date`）等、改正履歴に依存しないデータが格納されます。\n\n\n> * `revision_info`\n>>&nbsp;&nbsp;改正後の法令名（`law_title`）や改正法令公布日（`amendment_promulgate_date`）等、改正履歴に依存するデータが格納されます。<br>\n>>&nbsp;&nbsp;法令の時点（`asof`）を指定した場合はその時点で最新の改正履歴を格納します。\n\n> * `law_full_text`\n>>&nbsp;&nbsp;法令の本文情報が格納されます。<br>\n>>&nbsp;&nbsp;要素（`elm`）パラメータを指定することで要素を絞り込んで本文を取得することができます。指定方法はSchemasの<a href="#model-elm">`elm`</a>を参照してください。\n\n\n## 法令本文のレスポンス形式\n> &nbsp;&nbsp;レスポンス形式（`response_format`）を指定することでデータのレスポンス形式をJSON、又はXMLに切り替えることができます。<br>\n> &nbsp;&nbsp;また、法令本文の形式（`law_full_text_format`）を指定することで法令本文（`law_full_text`）のレスポンス形式を切り替えることができます。\n\n> * レスポンス形式（`response_format`）を`json` 、かつ法令本文（`law_full_text`） を`xml`で指定した場合、法令本文（`law_full_text`）はXML形式で返却されます。<br>\n\n> * レスポンス形式（`response_format`）を`xml`、かつ法令本文（`law_full_text`）を`json`で指定した場合、法令本文（`law_full_text`）はJSON形式で返却されます。<br>\n\n>> <font color="red">上記のように`response_format`と`law_full_text`が異なる場合、`law_full_text`の返却値はBase64でエンコードしておりますので、ご利用の際はBase64でデコードしてください。</font>\n\n\n## XMLとJSONの関係性\n\n>> 例）以下のXMLをJSONで表した場合の対応表を以下に記します。<br>\n>> ### XML\n>>> <pre><code>&lt;Sentence Num="1" WritingMode="vertical"&gt;\n&nbsp;&nbsp;この法律は、処分、行政指導及び届出に関する手続並びに命令等を定める手続に関し、・・・\n&lt;/Sentence&gt;\n</pre></code>\n\n>> ### JSON（詳細版）\n>>> <pre><code>{\n&nbsp;&nbsp;"tag": "Sentence",\n&nbsp;&nbsp;"attr": {\n&nbsp;&nbsp;&nbsp;&nbsp;"Num": "1",\n&nbsp;&nbsp;&nbsp;&nbsp;"WritingMode": "vertical"\n&nbsp;&nbsp;},\n&nbsp;&nbsp;"children": [\n&nbsp;&nbsp;&nbsp;&nbsp;"この法律は、処分、行政指導及び届出に関する手続並びに命令等を定める手続に関し、・・・"\n&nbsp;&nbsp;]\n}\n</pre></code>\n\n>> ### JSON（簡易版）\n>>> <pre><code>{\n&nbsp;&nbsp;"Sentence": [  \n&nbsp;&nbsp;&nbsp;&nbsp; "この法律は、処分、行政指導及び届出に関する手続並びに命令等を定める手続に関し、・・・"\n&nbsp;&nbsp;&nbsp;&nbsp;]\n}\n</code></pre>\n\n>>> - インライン要素（Ruby等）はテキストにタグごと埋め込まれます。\n>>> - 属性は`AmendLawNum`、`Extract`、`Paragraph`要素の`Num`のみ、フィールドとして含まれます。\n\n\n>> ### XMLとJSON（詳細版）の対応表\n>>> <table bgcolor="white" border="1">\n  <tr bgcolor="#DDFFFF">\n    <th width="10%">項目名</th>\n    <th width="30%">XML</th>\n    <th width="30%">JSON（詳細版）</th>\n    <th width="30%">JSON（簡易版）</th>\n  </tr>\n  <tr>\n    <td>タグ</td>\n    <td>Sentence</td>\n    <td>"tag": "Sentence"</td>\n    <td>Sentence</td>\n  </tr>\n  <tr>\n    <td>属性</td>\n    <td>Num="1" WritingMode="vertical"</td>\n    <td>"attr": {"Num": "1","WritingMode": "vertical"}</td>\n    <td>なし（一部の属性は、該当タグと同階層に別要素として格納する場合あり）</td>\n    </tr>\n  <tr>\n    <td>子要素</td>\n    <td>この法律は、処分、行政指導及び届出に関する手続並びに命令等を定める手続に関し、・・・</td>\n    <td>"children": ["この法律は、処分、行政指導及び届出に関する手続並びに命令等を定める手続に関し、・・・"]</td>\n    <td>この法律は、処分、行政指導及び届出に関する手続並びに命令等を定める手続に関し、・・・</td>\n  </tr>\n</table>\n',
      successDescription: '200 リクエスト処理、レスポンス処理が正しく行えた時',
    })
    .input(
      z.object({
        law_id_or_num_or_revision_id: z.string(),
        law_full_text_format: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            ResponseFormatSchema.nullable().default(null),
          )
          .exactOptional(),
        asof: z.iso.date().exactOptional(),
        elm: ElmSchema.exactOptional(),
        json_format: z.enum(['full', 'light']).nullable().exactOptional(),
        omit_amendment_suppl_provision: z.stringbool().exactOptional(),
        include_attached_file_content: z.stringbool().exactOptional(),
        response_format: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            ResponseFormatSchema.nullable().default(null),
          )
          .exactOptional(),
      }),
    )
    .output(LawDataResponseSchema),
  getAttachmentLawRevisionId: oc
    .route({
      method: 'GET',
      path: '/attachment/{law_revision_id}',
      tags: ['laws-api'],
      summary: '添付ファイル取得API',
      description:
        '## 概要\n> &nbsp;&nbsp;法令履歴ID（`law_revision_id`）を指定必須パラメータとして、法令本文の添付ファイルを取得します。<br>\n> &nbsp;&nbsp;法令データ上に存在する添付ファイルの拡張子には、`jpg`、`pdf`があります。<br>\n\n> &nbsp;&nbsp;法令本文取得APIのレスポンスデータに含まれる`attached_files_info`のsrc属性（`src`）を指定することで特定の添付ファイルが取得できます。<br>\n> &nbsp;&nbsp;src属性（`src`）を指定しない場合は、法令本文に含まれる添付ファイルをZip形式で一括取得できます。\n\n\n## 補足事項\n> &nbsp;&nbsp;src属性（`src`）の指定有無によってレスポンスの動作が異なります。<br>\n\n> &nbsp;&nbsp;src属性（`src`）指定時、\n> * &nbsp;&nbsp;SwaggerUIでAPIを実行した場合、`jpg`が返却される場合は画像が表示されます。`pdf`の場合はダウンロードリンクが表示されます。\n> * &nbsp;&nbsp;URLを直接入力した場合、`jpg`が返却される場合は画像が表示されます。`pdf`の場合はファイルがダウンロードされます。\n\n> &nbsp;&nbsp;src属性（`src`）未指定時、\n> * &nbsp;&nbsp;SwaggerUIでAPIを実行した場合、`jpg`、`pdf`のいずれもダウンロードリンクが表示されます。\n> * &nbsp;&nbsp;URLを直接入力した場合、`jpg`、`pdf`のいずれもZip形式でファイルがダウンロードされます。\n',
      successDescription: '200 リクエスト処理、レスポンス処理が正しく行えた時',
    })
    .input(z.object({ law_revision_id: z.string(), src: z.string().exactOptional() })),
  getKeyword: oc
    .route({
      method: 'GET',
      path: '/keyword',
      tags: ['laws-api'],
      summary: 'キーワード検索API',
      description:
        '## 概要\n> キーワード（`keyword`）を指定必須とし、法令本文内に指定したキーワード（`keyword`）を含む法令を取得します。<br>\n> 本エンドポイントでは、法令本文（`law_full_text`）を対象に全文検索を行います。<br>\n> 指定任意のパラメータと組み合わせることで、返却データを絞り込むことができます。\n\n## 補足事項\n> &nbsp;&nbsp;本エンドポイントで返却されるデータの解説は以下のとおりです。\n\n> * `law_info`\n>> &nbsp;&nbsp;&nbsp;法令番号（`law_num`）や公布日（`promulgation_date`）等、改正履歴に依存しないデータが格納されます。\n<br>\n\n> * `revision_info`\n>> &nbsp;&nbsp;&nbsp;改正後の法令名（`law_title`）や改正法令公布日（`amendment_promulgate_date`）等、改正履歴に依存するデータが格納されます。<br>\n>> &nbsp;&nbsp;&nbsp;法令の時点（`asof`）を指定した場合はその時点で最新の改正履歴を格納します。<br>\n\n> * ### `sentences`\n>> &nbsp;&nbsp;キーワード（`keyword`）に該当する法令本文の見出し等の構造（`position`）と条文内容（`text`）が格納されます。\n',
      successDescription: '200 リクエスト処理、レスポンス処理が正しく行えた時',
    })
    .input(
      z.object({
        keyword: z.string(),
        law_num: z.string().exactOptional(),
        law_num_era: LawNumEraSchema.exactOptional(),
        law_num_num: z.string().exactOptional(),
        law_num_type: LawNumTypeSchema.exactOptional(),
        law_num_year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        law_type: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(LawTypeSchema),
            ),
          )
          .exactOptional(),
        asof: z.iso.date().exactOptional(),
        category_cd: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(CategoryCdSchema),
            ),
          )
          .exactOptional(),
        promulgation_date_from: z.iso.date().exactOptional(),
        promulgation_date_to: z.iso.date().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        order: z.string().exactOptional(),
        response_format: z
          .preprocess((val) => (val === 'null' ? null : val), ResponseFormatSchema.nullable())
          .exactOptional(),
        sentences_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sentence_text_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        highlight_tag: z.string().exactOptional(),
      }),
    )
    .output(KeywordResponseSchema),
  getLawFileFileTypeLawIdOrNumOrRevisionId: oc
    .route({
      method: 'GET',
      path: '/law_file/{file_type}/{law_id_or_num_or_revision_id}',
      tags: ['laws-api'],
      summary: '法令本文ファイル取得API',
      description:
        '## 概要\n> &nbsp;&nbsp;法令ID（`law_id`）、法令番号（`law_num`）、法令履歴ID（`law_revision_id`）のいずれかと、ファイル種別（`file_type`）を指定必須として、<br>\n> &nbsp;&nbsp;法令本文をダウンロードすることができます。\n',
      successDescription: '200 リクエスト処理、レスポンス処理が正しく行えた時',
    })
    .input(
      z.object({
        law_id_or_num_or_revision_id: z.string(),
        file_type: FileTypeSchema,
        asof: z.iso.date().exactOptional(),
      }),
    ),
}
