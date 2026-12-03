import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  InvoiceCancelStatusResponseSchema,
  InvoiceIndexResponseSchema,
  InvoiceRequestLinesSchema,
  InvoiceRequestSchema,
  InvoiceResponseSchema,
  InvoiceShowResponseSchema,
  TemplateIndexResponseSchema,
} from '../components'

export const getInvoices = os
  .route({
    method: 'GET',
    path: '/invoices',
    tags: ['Invoices'],
    summary: '請求書一覧の取得\n',
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      company_id: v.pipe(
        v.string(),
        v.metadata({ type: 'integer', format: 'int64', minimum: 1 }),
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
      ),
      invoice_number: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
      subject: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
      partner_ids: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
      payment_status: v.optional(
        v.picklist(['settled', 'unsettled', 'canceled', 'unprocessed', 'failed']),
      ),
      deal_status: v.optional(v.picklist(['registered', 'unregistered'])),
      sending_status: v.optional(v.picklist(['sent', 'unsent'])),
      cancel_status: v.optional(v.picklist(['canceled', 'uncanceled'])),
      start_billing_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      end_billing_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      start_payment_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      end_payment_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(2147483647),
        ),
      ),
      sales_management_origin: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
    }),
  )
  .output(InvoiceIndexResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvoices = os
  .route({
    method: 'POST',
    path: '/invoices',
    tags: ['Invoices'],
    summary: '請求書の作成\n',
    description:
      '請求書の作成をします。\n\nissue_date, account_item_id, tax_code, item_id, section_id, tag_ids, segment_1_tag_id, segment_2_tag_id, segment_3_tag_id は、取引登録の下書き保存で利用されます。\n\ntag_idsは10個まで設定可能です。',
    successStatus: 201,
    successDescription:
      'The request has succeeded and a new resource has been created as a result.',
  })
  .input(InvoiceRequestSchema)
  .output(InvoiceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInvoicesTemplates = os
  .route({
    method: 'GET',
    path: '/invoices/templates',
    tags: ['Invoices'],
    summary: '使用可能な請求書の帳票テンプレート一覧の取得\n',
    description: '使用可能な請求書の帳票テンプレート一覧を返します。',
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      company_id: v.pipe(
        v.string(),
        v.metadata({ type: 'integer', format: 'int64', minimum: 1 }),
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
      ),
    }),
  )
  .output(TemplateIndexResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInvoicesId = os
  .route({
    method: 'GET',
    path: '/invoices/{id}',
    tags: ['Invoices'],
    summary: '請求書の取得\n',
    description: '指定されたIDの請求書を返します。',
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
      company_id: v.pipe(
        v.string(),
        v.metadata({ type: 'integer', format: 'int64', minimum: 1 }),
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
      ),
    }),
  )
  .output(InvoiceShowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInvoicesId = os
  .route({
    method: 'PUT',
    path: '/invoices/{id}',
    tags: ['Invoices'],
    summary: '請求書の更新\n',
    description:
      '請求書の更新をします。\n\nissue_date, account_item_id, tax_code, item_id, section_id, tag_ids, segment_1_tag_id, segment_2_tag_id, segment_3_tag_id は、取引登録の下書き保存で利用されます。\n\ntag_idsは10個まで設定可能です。',
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
      company_id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9223372036854774784n),
        ),
        v.description('事業所ID'),
      ),
      template_id: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854774784n),
          ),
          v.description(
            '帳票テンプレートID（指定しない場合、事業所の既定のテンプレートが指定されます。）',
          ),
        ),
      ),
      invoice_number: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description(
            '請求書番号<br>\n- 採番の設定が、[自動採番する]の場合、指定できません。\n- 採番の設定が、[自動採番する]以外の場合、必須になります。',
          ),
        ),
      ),
      branch_no: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
          v.description('枝番'),
        ),
      ),
      billing_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
        v.description('請求日'),
      ),
      issue_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
          v.description(
            '発生日（取引登録の下書き保存で利用されます。）\n- 入力がない場合、請求日が補完されます。',
          ),
        ),
      ),
      payment_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
          v.description(
            '期日\n- payment_typeがtransferの場合、入金期日に該当します。\n- payment_typeがdirect_debitの場合、振替日に該当します。\n- payment_typeがcardの場合、カード支払期日に該当します。',
          ),
        ),
      ),
      payment_type: v.optional(
        v.pipe(
          v.optional(v.picklist(['transfer', 'direct_debit', 'card']), 'transfer'),
          v.description(
            "入金方法 (振込: transfer, 振替: direct_debit, カード: card)\n- payment_typeがcardの場合、決済連携（M's PayBridge連携）の設定が必要です。\n- payment_typeがdirect_debitの場合、決済連携（M's PayBridge連携）の設定状況によって入金方法種別が異なります。M's PayBridge連携を設定済みで取引先決済連携で有効な口座が登録されている取引先の場合は、M's PayBridgeを通じて口座振替を行う入金方法種別「振替（M's PayBridge）」の請求書であることを示します。それ以外の場合は、決済基盤と連携しない入金方法種別「振替」の請求書であることを示します。",
          ),
        ),
      ),
      subject: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)), v.description('件名')),
      ),
      tax_entry_method: v.pipe(
        v.picklist(['in', 'out']),
        v.description('消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））'),
      ),
      tax_fraction: v.pipe(
        v.picklist(['omit', 'round_up', 'round']),
        v.description(
          '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        ),
      ),
      line_amount_fraction: v.optional(
        v.pipe(
          v.nullable(v.picklist(['omit', 'round_up', 'round'])),
          v.description(
            '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
          ),
        ),
      ),
      withholding_tax_entry_method: v.pipe(
        v.picklist(['in', 'out']),
        v.description('源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）'),
      ),
      include_amount_brought_forward: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '繰越金額を含めるかどうか（true: 含める、false: 含めない）<br>\n- 含める場合は、amount_brought_forwardに繰越金額を指定することができます。\n- 含める場合でamount_brought_forwardの指定がない場合は、 帳票に指定されたpartner_id, partner_codeに紐づく未決済残高が繰越金額として利用されます。',
          ),
        ),
      ),
      amount_brought_forward: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(-999999999999n),
            v.maxValue(999999999999n),
          ),
          v.description(
            '繰越金額<br>\ninclude_amount_brought_forward に true を指定する場合のみ、指定できます。',
          ),
        ),
      ),
      invoice_note: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(4000)),
          v.description('備考'),
        ),
      ),
      memo: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
          v.description('社内メモ'),
        ),
      ),
      partner_id: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(9223372036854774784n),
          ),
          v.description(
            "取引先ID<br>\n取引先IDと取引先コードはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
          ),
        ),
      ),
      partner_code: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "取引先コード<br>\n取引先コードと取引先IDはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
          ),
        ),
      ),
      partner_title: v.pipe(
        v.picklist(['御中', '様', '(空白)', '（空白）']),
        v.description(
          '敬称（御中、様、(空白)の3つから選択）\n- [非推奨]全角カッコの（空白）は削除予定です。\n- 全角カッコの（空白）を指定した場合、はレスポンスは、半角カッコの(空白)になります。',
        ),
      ),
      partner_address_zipcode: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[0-9]{3}-?[0-9]{4}$/),
            v.minCodePoints(1),
            v.maxCodePoints(10),
          ),
          v.description(
            '郵便番号\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく郵便番号が利用されます。',
          ),
        ),
      ),
      partner_address_prefecture_code: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(46)),
          v.description(
            '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく都道府県コードが利用されます。',
          ),
        ),
      ),
      partner_address_street_name1: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(
            '取引先 市区町村・番地\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 市区町村・番地が利用されます。',
          ),
        ),
      ),
      partner_address_street_name2: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(
            '取引先 建物名・部屋番号など\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 建物名・部屋番号などが利用されます。',
          ),
        ),
      ),
      partner_contact_department: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(
            '取引先部署\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先部署が利用されます。',
          ),
        ),
      ),
      partner_contact_email_cc: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(
            '取引先担当者メールアドレス（CC）\n- 入力がない場合、メールテンプレートに指定されたCCが利用されます。\n- カンマ区切りで複数メールアドレスに送付可能です。',
          ),
        ),
      ),
      partner_contact_email_to: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(
            '取引先担当者メールアドレス（TO）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者メールアドレスが利用されます。\n- カンマ区切りで複数メールアドレスに送付可能です。',
          ),
        ),
      ),
      partner_contact_name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(
            '取引先担当者名\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者名が利用されます。',
          ),
        ),
      ),
      partner_display_name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description(
            '取引先宛名\n- 帳票の宛名に利用されます。\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先名称が利用されます。',
          ),
        ),
      ),
      partner_sending_method: v.optional(
        v.pipe(
          v.nullable(v.picklist(['email', 'posting', 'email_and_posting'])),
          v.description(
            '取引先への送付方法\n- 一括送付時に取引先マスタに登録された送付方法以外を利用したい場合に指定します。\n- 入力がない場合、取引先マスタに登録された送付方法で一括送付を行います。',
          ),
        ),
      ),
      partner_bank_account: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description(
            '取引先口座\n- payment_typeがdirect_debitの場合に指定可能です。\n- 入力がない場合またはpayment_typeがtransferの場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先口座が利用されます。',
          ),
        ),
      ),
      company_contact_name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('自社担当者(デフォルトは表示ユーザー名が補完されます)'),
        ),
      ),
      company_name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('自社名を上書きする場合に指定します。'),
        ),
      ),
      company_description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('自社説明を上書きする場合に指定します。'),
        ),
      ),
      bank_account_to_transfer: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('振込先を上書きする場合に指定します。'),
        ),
      ),
      lines: v.pipe(v.array(InvoiceRequestLinesSchema), v.description('請求書の明細行')),
    }),
  )
  .output(InvoiceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInvoicesIdCancel = os
  .route({
    method: 'PUT',
    path: '/invoices/{id}/cancel',
    tags: ['Invoices'],
    summary: '請求書の取消\n',
    description:
      '指定された請求書を取消状態にします。\n\n取引が紐づいている場合は取引も削除されます。',
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
      company_id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9223372036854774784n),
        ),
        v.description('事業所ID'),
      ),
    }),
  )
  .output(InvoiceCancelStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInvoicesIdUncancel = os
  .route({
    method: 'PUT',
    path: '/invoices/{id}/uncancel',
    tags: ['Invoices'],
    summary: '取消された請求書の復元\n',
    description: '指定された取消済み請求書を復元します。',
    successDescription: 'The request has succeeded.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
      company_id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(9223372036854774784n),
        ),
        v.description('事業所ID'),
      ),
    }),
  )
  .output(InvoiceCancelStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
