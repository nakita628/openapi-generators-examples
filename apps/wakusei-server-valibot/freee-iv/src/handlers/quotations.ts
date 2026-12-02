import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  QuotationCancelStatusResponseSchema,
  QuotationIndexResponseSchema,
  QuotationRequestLinesSchema,
  QuotationRequestSchema,
  QuotationResponseSchema,
  QuotationShowResponseSchema,
  TemplateIndexResponseSchema,
} from '../components'

export const getQuotations = os
  .route({
    method: 'GET',
    path: '/quotations',
    tags: ['Quotations'],
    summary: '見積書一覧の取得\n',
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
      quotation_number: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
      subject: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
      partner_ids: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
      sending_status: v.optional(v.picklist(['sent', 'unsent'])),
      cancel_status: v.optional(v.picklist(['canceled', 'uncanceled'])),
      start_quotation_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      end_quotation_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      start_expiration_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
      ),
      end_expiration_date: v.optional(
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
  .output(QuotationIndexResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuotations = os
  .route({
    method: 'POST',
    path: '/quotations',
    tags: ['Quotations'],
    summary: '見積書の作成\n',
    description: '見積書の作成をします。',
    successStatus: 201,
    successDescription:
      'The request has succeeded and a new resource has been created as a result.',
  })
  .input(QuotationRequestSchema)
  .output(QuotationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQuotationsTemplates = os
  .route({
    method: 'GET',
    path: '/quotations/templates',
    tags: ['Quotations'],
    summary: '使用可能な見積書の帳票テンプレート一覧の取得\n',
    description: '使用可能な見積書の帳票テンプレート一覧を返します。',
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

export const getQuotationsId = os
  .route({
    method: 'GET',
    path: '/quotations/{id}',
    tags: ['Quotations'],
    summary: '見積書の取得\n',
    description: '指定されたIDの見積書を返します。',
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
  .output(QuotationShowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putQuotationsId = os
  .route({
    method: 'PUT',
    path: '/quotations/{id}',
    tags: ['Quotations'],
    summary: '見積書の更新\n',
    description: '見積書の更新をします。',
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
      quotation_number: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description(
            '見積書番号<br>\n- 採番の設定が、[自動採番する]の場合、指定できません。\n- 採番の設定が、[自動採番する]以外の場合、必須になります。',
          ),
        ),
      ),
      branch_no: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
          v.description('枝番'),
        ),
      ),
      quotation_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
        ),
        v.description('見積日'),
      ),
      expiration_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
            v.regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/),
          ),
          v.description('有効期限'),
        ),
      ),
      delivery_deadline: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('納品期限'),
        ),
      ),
      delivery_location: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('納品場所'),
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
      quotation_note: v.optional(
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
      company_contact_name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('自社担当者(デフォルトは操作者の表示ユーザー名が補完されます)'),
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
          v.description('自社説明を上書きする場合に指定します。。'),
        ),
      ),
      lines: v.pipe(v.array(QuotationRequestLinesSchema), v.description('見積書の明細行')),
    }),
  )
  .output(QuotationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putQuotationsIdCancel = os
  .route({
    method: 'PUT',
    path: '/quotations/{id}/cancel',
    tags: ['Quotations'],
    summary: '見積書の取消\n',
    description: '指定された見積書を取消状態にします。',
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
  .output(QuotationCancelStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putQuotationsIdUncancel = os
  .route({
    method: 'PUT',
    path: '/quotations/{id}/uncancel',
    tags: ['Quotations'],
    summary: '取消された見積書の復元\n',
    description: '指定された取消済み見積書を復元します。',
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
  .output(QuotationCancelStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
