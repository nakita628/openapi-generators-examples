import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ReceiptCancelStatusResponseSchema,
  ReceiptIndexResponseSchema,
  ReceiptRequestLinesSchema,
  ReceiptRequestSchema,
  ReceiptResponseSchema,
  ReceiptShowResponseSchema,
  TemplateIndexResponseSchema,
} from '../components'

export const getReceipts = os
  .route({
    method: 'GET',
    path: '/receipts',
    tags: ['Receipts'],
    summary: '領収書一覧の取得\n',
    description: '領収書の一覧を返します。',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      company_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      'receipt_number?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'subject?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'partner_ids?': type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
      'deal_status?': type("'registered' | 'unregistered'"),
      'sending_status?': type("'sent' | 'unsent'"),
      'payment_status?': type("'settled' | 'unsettled'"),
      'cancel_status?': type("'canceled' | 'uncanceled'"),
      'start_receipt_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'end_receipt_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 2147483647'),
    }),
  )
  .output(ReceiptIndexResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReceipts = os
  .route({
    method: 'POST',
    path: '/receipts',
    tags: ['Receipts'],
    summary: '領収書の作成\n',
    description:
      '領収書の作成をします。\n\nissue_date, account_item_id, tax_code, item_id, section_id, tag_ids, segment_1_tag_id, segment_2_tag_id, segment_3_tag_id は、取引登録の下書き保存で利用されます。\n\ntag_idsは10個まで設定可能です。',
    successStatus: 201,
    successDescription:
      'The request has succeeded and a new resource has been created as a result.',
  })
  .input(ReceiptRequestSchema)
  .output(ReceiptResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReceiptsTemplates = os
  .route({
    method: 'GET',
    path: '/receipts/templates',
    tags: ['Receipts'],
    summary: '使用可能な領収書の帳票テンプレート一覧の取得\n',
    description: '使用可能な領収書の帳票テンプレート一覧を返します。',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      company_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    }),
  )
  .output(TemplateIndexResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReceiptsId = os
  .route({
    method: 'GET',
    path: '/receipts/{id}',
    tags: ['Receipts'],
    summary: '領収書の取得\n',
    description: '指定されたIDの領収書を返します。',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      company_id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    }),
  )
  .output(ReceiptShowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putReceiptsId = os
  .route({
    method: 'PUT',
    path: '/receipts/{id}',
    tags: ['Receipts'],
    summary: '領収書の更新\n',
    description:
      '領収書の更新をします。\n\nissue_date, account_item_id, tax_code, item_id, section_id, tag_ids, segment_1_tag_id, segment_2_tag_id, segment_3_tag_id は、取引登録の下書き保存で利用されます。\n\ntag_idsは10個まで設定可能です。',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      company_id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow(
          (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
        )
        .describe('事業所ID'),
      'template_id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow(
          (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
        )
        .describe(
          '帳票テンプレートID（指定しない場合、事業所の既定のテンプレートが指定されます。）',
        ),
      'receipt_number?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          '領収書番号<br>\n- 採番の設定が、[自動採番する]の場合、指定できません。\n- 採番の設定が、[自動採番する]以外の場合、必須になります。',
        ),
      'branch_no?': type('number.integer >= 0 & number.integer <= 2147483647').describe('枝番'),
      receipt_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
        .describe('領収日'),
      'issue_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      )
        .and(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
        .describe(
          '発生日（取引登録の下書き保存で利用されます。）\n- 入力がない場合、領収日が補完されます。',
        ),
      'subject?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('件名'),
      tax_entry_method: type("'in' | 'out'").describe(
        '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
      ),
      tax_fraction: type("'omit' | 'round_up' | 'round'").describe(
        '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
      ),
      'line_amount_fraction?': type("'omit' | 'round_up' | 'round' | null").describe(
        '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
      ),
      withholding_tax_entry_method: type("'in' | 'out'").describe(
        '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）',
      ),
      'receipt_note?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'))
        .describe('備考'),
      'memo?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
        .describe('社内メモ'),
      'partner_id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow(
          (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
        )
        .describe(
          "取引先ID<br>\n取引先IDと取引先コードはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
        ),
      'partner_code?': type('string').describe(
        "取引先コード<br>\n取引先コードと取引先IDはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
      ),
      partner_title: type("'御中' | '様' | '(空白)' | '（空白）'").describe(
        '敬称（御中、様、(空白)の3つから選択）\n- [非推奨]全角カッコの（空白）は削除予定です。\n- 全角カッコの（空白）を指定した場合、はレスポンスは、半角カッコの(空白)になります。',
      ),
      'partner_address_zipcode?': type('string')
        .and(/^[0-9]{3}-?[0-9]{4}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
        .describe(
          '郵便番号\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく郵便番号が利用されます。',
        ),
      'partner_address_prefecture_code?': type(
        'number.integer >= -1 & number.integer <= 46',
      ).describe(
        '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく都道府県コードが利用されます。',
      ),
      'partner_address_street_name1?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          '取引先 市区町村・番地\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 市区町村・番地が利用されます。',
        ),
      'partner_address_street_name2?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          '取引先 建物名・部屋番号など\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 建物名・部屋番号などが利用されます。',
        ),
      'partner_contact_department?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          '取引先部署\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先部署が利用されます。',
        ),
      'partner_contact_name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          '取引先担当者名\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者名が利用されます。',
        ),
      'partner_display_name?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          '取引先宛名\n- 帳票の宛名に利用されます。\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先名称が利用されます。',
        ),
      'company_contact_name?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('自社担当者(デフォルトは表示ユーザー名が補完されます)'),
      'company_name?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('自社名を上書きする場合に指定します。'),
      'company_description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('自社説明を上書きする場合に指定します。'),
      lines: type(ReceiptRequestLinesSchema).array().describe('領収書の明細行'),
    }),
  )
  .output(ReceiptResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putReceiptsIdCancel = os
  .route({
    method: 'PUT',
    path: '/receipts/{id}/cancel',
    tags: ['Receipts'],
    summary: '領収書の取消\n',
    description:
      '指定された領収書を取消状態にします。\n\n取引が紐づいている場合は取引も削除されます。',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      company_id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow(
          (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
        )
        .describe('事業所ID'),
    }),
  )
  .output(ReceiptCancelStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putReceiptsIdUncancel = os
  .route({
    method: 'PUT',
    path: '/receipts/{id}/uncancel',
    tags: ['Receipts'],
    summary: '取消された領収書の復元\n',
    description: '指定された取消済み領収書を復元します。',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2147483647'),
      company_id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow(
          (data, ctx) => data <= 9223372036854774784n || ctx.mustBe('at most 9223372036854774784'),
        )
        .describe('事業所ID'),
    }),
  )
  .output(ReceiptCancelStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
