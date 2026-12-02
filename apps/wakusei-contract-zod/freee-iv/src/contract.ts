import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  DeliverySlipCancelStatusResponseSchema,
  DeliverySlipIndexResponseSchema,
  DeliverySlipRequestLinesSchema,
  DeliverySlipRequestSchema,
  DeliverySlipResponseSchema,
  DeliverySlipShowResponseSchema,
  InvoiceCancelStatusResponseSchema,
  InvoiceIndexResponseSchema,
  InvoiceRequestLinesSchema,
  InvoiceRequestSchema,
  InvoiceResponseSchema,
  InvoiceShowResponseSchema,
  PaymentNoticeCancelStatusResponseSchema,
  PaymentNoticeIndexResponseSchema,
  PaymentNoticeRequestLinesSchema,
  PaymentNoticeRequestSchema,
  PaymentNoticeResponseSchema,
  PaymentNoticeShowResponseSchema,
  PurchaseOrderCancelStatusResponseSchema,
  PurchaseOrderIndexResponseSchema,
  PurchaseOrderRequestLinesSchema,
  PurchaseOrderRequestSchema,
  PurchaseOrderResponseSchema,
  PurchaseOrderShowResponseSchema,
  QuotationCancelStatusResponseSchema,
  QuotationIndexResponseSchema,
  QuotationRequestLinesSchema,
  QuotationRequestSchema,
  QuotationResponseSchema,
  QuotationShowResponseSchema,
  ReceiptCancelStatusResponseSchema,
  ReceiptIndexResponseSchema,
  ReceiptRequestLinesSchema,
  ReceiptRequestSchema,
  ReceiptResponseSchema,
  ReceiptShowResponseSchema,
  TemplateIndexResponseSchema,
} from './components'

export const contract = {
  getDeliverySlips: oc
    .route({
      method: 'GET',
      path: '/delivery_slips',
      tags: ['DeliverySlips'],
      summary: '納品書一覧の取得\n',
      description: '納品書の一覧を返します。',
      successDescription: 'The request has succeeded.',
    })
    .input(
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        delivery_slip_number: z.string().min(1).max(255).exactOptional(),
        subject: z.string().min(1).max(255).exactOptional(),
        partner_ids: z.string().max(255).exactOptional(),
        payment_status: z.enum(['settled', 'unsettled']).exactOptional(),
        deal_status: z.enum(['registered', 'unregistered']).exactOptional(),
        sending_status: z.enum(['sent', 'unsent']).exactOptional(),
        cancel_status: z.enum(['canceled', 'uncanceled']).exactOptional(),
        start_delivery_slip_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        end_delivery_slip_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(2147483647),
          )
          .exactOptional(),
        sales_management_origin: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(DeliverySlipIndexResponseSchema),
  postDeliverySlips: oc
    .route({
      method: 'POST',
      path: '/delivery_slips',
      tags: ['DeliverySlips'],
      summary: '納品書の作成\n',
      description:
        '納品書の作成をします。\n\nissue_date, account_item_id, tax_code, item_id, section_id, tag_ids, segment_1_tag_id, segment_2_tag_id, segment_3_tag_id は、取引登録の下書き保存で利用されます。\n\ntag_idsは10個まで設定可能です。',
      successStatus: 201,
      successDescription:
        'The request has succeeded and a new resource has been created as a result.',
    })
    .input(DeliverySlipRequestSchema)
    .output(DeliverySlipResponseSchema),
  getDeliverySlipsTemplates: oc
    .route({
      method: 'GET',
      path: '/delivery_slips/templates',
      tags: ['DeliverySlips'],
      summary: '使用可能な納品書の帳票テンプレート一覧の取得\n',
      description: '使用可能な納品書の帳票テンプレート一覧を返します。',
      successDescription: 'The request has succeeded.',
    })
    .input(z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
    .output(TemplateIndexResponseSchema),
  getDeliverySlipsId: oc
    .route({
      method: 'GET',
      path: '/delivery_slips/{id}',
      tags: ['DeliverySlips'],
      summary: '納品書の取得\n',
      description: '指定されたIDの納品書を返します。',
      successDescription: 'The request has succeeded.',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(2147483647),
        ),
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    )
    .output(DeliverySlipShowResponseSchema),
  putDeliverySlipsId: oc
    .route({
      method: 'PUT',
      path: '/delivery_slips/{id}',
      tags: ['DeliverySlips'],
      summary: '納品書の更新\n',
      description:
        '納品書の更新をします。\n\nissue_date, account_item_id, tax_code, item_id, section_id, tag_ids, segment_1_tag_id, segment_2_tag_id, segment_3_tag_id は、取引登録の下書き保存で利用されます。\n\ntag_idsは10個まで設定可能です。',
      successDescription: 'The request has succeeded.',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(2147483647),
        ),
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854774784n))
          .meta({ description: '事業所ID' }),
        template_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854774784n))
          .meta({
            description:
              '帳票テンプレートID（指定しない場合、事業所の既定のテンプレートが指定されます。）',
          })
          .exactOptional(),
        delivery_slip_number: z
          .string()
          .max(255)
          .meta({
            description:
              '納品書番号<br>\n- 採番の設定が、[自動採番する]の場合、指定できません。\n- 採番の設定が、[自動採番する]以外の場合、必須になります。',
          })
          .exactOptional(),
        branch_no: z.int().min(0).max(2147483647).meta({ description: '枝番' }).exactOptional(),
        delivery_slip_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .meta({ description: '納品日' }),
        issue_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .meta({
            description:
              '発生日（取引登録の下書き保存で利用されます。）\n- 入力がない場合、納品日が補完されます。',
          })
          .exactOptional(),
        subject: z.string().min(1).max(255).meta({ description: '件名' }).exactOptional(),
        tax_entry_method: z
          .enum(['in', 'out'])
          .meta({
            description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
          }),
        tax_fraction: z
          .enum(['omit', 'round_up', 'round'])
          .meta({
            description:
              '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
          }),
        line_amount_fraction: z
          .enum(['omit', 'round_up', 'round'])
          .nullable()
          .meta({
            description:
              '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
          })
          .exactOptional(),
        withholding_tax_entry_method: z
          .enum(['in', 'out'])
          .meta({ description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）' }),
        delivery_slip_note: z
          .string()
          .min(0)
          .max(4000)
          .meta({ description: '備考' })
          .exactOptional(),
        memo: z.string().min(1).max(2000).meta({ description: '社内メモ' }).exactOptional(),
        partner_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854774784n))
          .meta({
            description:
              "取引先ID<br>\n取引先IDと取引先コードはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
          })
          .exactOptional(),
        partner_code: z
          .string()
          .meta({
            description:
              "取引先コード<br>\n取引先コードと取引先IDはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
          })
          .exactOptional(),
        partner_title: z
          .enum(['御中', '様', '(空白)', '（空白）'])
          .meta({
            description:
              '敬称（御中、様、(空白)の3つから選択）\n- [非推奨]全角カッコの（空白）は削除予定です。\n- 全角カッコの（空白）を指定した場合、はレスポンスは、半角カッコの(空白)になります。',
          }),
        partner_address_zipcode: z
          .string()
          .regex(/^[0-9]{3}-?[0-9]{4}$/)
          .min(1)
          .max(10)
          .meta({
            description:
              '郵便番号\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく郵便番号が利用されます。',
          })
          .exactOptional(),
        partner_address_prefecture_code: z
          .int()
          .min(-1)
          .max(46)
          .meta({
            description:
              '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく都道府県コードが利用されます。',
          })
          .exactOptional(),
        partner_address_street_name1: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              '取引先 市区町村・番地\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 市区町村・番地が利用されます。',
          })
          .exactOptional(),
        partner_address_street_name2: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              '取引先 建物名・部屋番号など\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 建物名・部屋番号などが利用されます。',
          })
          .exactOptional(),
        partner_contact_department: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              '取引先部署\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先部署が利用されます。',
          })
          .exactOptional(),
        partner_contact_email_cc: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              '取引先担当者メールアドレス（CC）\n- 入力がない場合、メールテンプレートに指定されたCCが利用されます。\n- カンマ区切りで複数メールアドレスに送付可能です。',
          })
          .exactOptional(),
        partner_contact_email_to: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              '取引先担当者メールアドレス（TO）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者メールアドレスが利用されます。\n- カンマ区切りで複数メールアドレスに送付可能です。',
          })
          .exactOptional(),
        partner_contact_name: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              '取引先担当者名\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者名が利用されます。',
          })
          .exactOptional(),
        partner_display_name: z
          .string()
          .max(255)
          .meta({
            description:
              '取引先宛名\n- 帳票の宛名に利用されます。\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先名称が利用されます。',
          })
          .exactOptional(),
        partner_sending_method: z
          .enum(['email', 'posting', 'email_and_posting'])
          .nullable()
          .meta({ description: '取引先への送付方法' })
          .exactOptional(),
        company_contact_name: z
          .string()
          .max(255)
          .meta({ description: '自社担当者(デフォルトは表示ユーザー名が補完されます)' })
          .exactOptional(),
        company_name: z
          .string()
          .max(255)
          .meta({ description: '自社名を上書きする場合に指定します。' })
          .exactOptional(),
        company_description: z
          .string()
          .max(255)
          .meta({ description: '自社説明を上書きする場合に指定します。' })
          .exactOptional(),
        lines: z.array(DeliverySlipRequestLinesSchema).meta({ description: '納品書の明細行' }),
      }),
    )
    .output(DeliverySlipResponseSchema),
  putDeliverySlipsIdCancel: oc
    .route({
      method: 'PUT',
      path: '/delivery_slips/{id}/cancel',
      tags: ['DeliverySlips'],
      summary: '納品書の取消\n',
      description:
        '指定された納品書を取消状態にします。\n\n取引が紐づいている場合は取引も削除されます。',
      successDescription: 'The request has succeeded.',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(2147483647),
        ),
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854774784n))
          .meta({ description: '事業所ID' }),
      }),
    )
    .output(DeliverySlipCancelStatusResponseSchema),
  putDeliverySlipsIdUncancel: oc
    .route({
      method: 'PUT',
      path: '/delivery_slips/{id}/uncancel',
      tags: ['DeliverySlips'],
      summary: '取消された納品書の復元\n',
      description: '指定された取消済み納品書を復元します。',
      successDescription: 'The request has succeeded.',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(2147483647),
        ),
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854774784n))
          .meta({ description: '事業所ID' }),
      }),
    )
    .output(DeliverySlipCancelStatusResponseSchema),
  getInvoices: oc
    .route({
      method: 'GET',
      path: '/invoices',
      tags: ['Invoices'],
      summary: '請求書一覧の取得\n',
      successDescription: 'The request has succeeded.',
    })
    .input(
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        invoice_number: z.string().min(1).max(255).exactOptional(),
        subject: z.string().min(1).max(255).exactOptional(),
        partner_ids: z.string().max(255).exactOptional(),
        payment_status: z
          .enum(['settled', 'unsettled', 'canceled', 'unprocessed', 'failed'])
          .exactOptional(),
        deal_status: z.enum(['registered', 'unregistered']).exactOptional(),
        sending_status: z.enum(['sent', 'unsent']).exactOptional(),
        cancel_status: z.enum(['canceled', 'uncanceled']).exactOptional(),
        start_billing_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        end_billing_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        start_payment_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        end_payment_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(2147483647),
          )
          .exactOptional(),
        sales_management_origin: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(InvoiceIndexResponseSchema),
  postInvoices: oc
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
    .output(InvoiceResponseSchema),
  getInvoicesTemplates: oc
    .route({
      method: 'GET',
      path: '/invoices/templates',
      tags: ['Invoices'],
      summary: '使用可能な請求書の帳票テンプレート一覧の取得\n',
      description: '使用可能な請求書の帳票テンプレート一覧を返します。',
      successDescription: 'The request has succeeded.',
    })
    .input(z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
    .output(TemplateIndexResponseSchema),
  getInvoicesId: oc
    .route({
      method: 'GET',
      path: '/invoices/{id}',
      tags: ['Invoices'],
      summary: '請求書の取得\n',
      description: '指定されたIDの請求書を返します。',
      successDescription: 'The request has succeeded.',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(2147483647),
        ),
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    )
    .output(InvoiceShowResponseSchema),
  putInvoicesId: oc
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(2147483647),
        ),
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854774784n))
          .meta({ description: '事業所ID' }),
        template_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854774784n))
          .meta({
            description:
              '帳票テンプレートID（指定しない場合、事業所の既定のテンプレートが指定されます。）',
          })
          .exactOptional(),
        invoice_number: z
          .string()
          .max(255)
          .meta({
            description:
              '請求書番号<br>\n- 採番の設定が、[自動採番する]の場合、指定できません。\n- 採番の設定が、[自動採番する]以外の場合、必須になります。',
          })
          .exactOptional(),
        branch_no: z.int().min(0).max(2147483647).meta({ description: '枝番' }).exactOptional(),
        billing_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .meta({ description: '請求日' }),
        issue_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .meta({
            description:
              '発生日（取引登録の下書き保存で利用されます。）\n- 入力がない場合、請求日が補完されます。',
          })
          .exactOptional(),
        payment_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .meta({
            description:
              '期日\n- payment_typeがtransferの場合、入金期日に該当します。\n- payment_typeがdirect_debitの場合、振替日に該当します。\n- payment_typeがcardの場合、カード支払期日に該当します。',
          })
          .exactOptional(),
        payment_type: z
          .enum(['transfer', 'direct_debit', 'card'])
          .default('transfer')
          .meta({
            description:
              "入金方法 (振込: transfer, 振替: direct_debit, カード: card)\n- payment_typeがcardの場合、決済連携（M's PayBridge連携）の設定が必要です。\n- payment_typeがdirect_debitの場合、決済連携（M's PayBridge連携）の設定状況によって入金方法種別が異なります。M's PayBridge連携を設定済みで取引先決済連携で有効な口座が登録されている取引先の場合は、M's PayBridgeを通じて口座振替を行う入金方法種別「振替（M's PayBridge）」の請求書であることを示します。それ以外の場合は、決済基盤と連携しない入金方法種別「振替」の請求書であることを示します。",
          })
          .exactOptional(),
        subject: z.string().min(1).max(255).meta({ description: '件名' }).exactOptional(),
        tax_entry_method: z
          .enum(['in', 'out'])
          .meta({
            description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
          }),
        tax_fraction: z
          .enum(['omit', 'round_up', 'round'])
          .meta({
            description:
              '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
          }),
        line_amount_fraction: z
          .enum(['omit', 'round_up', 'round'])
          .nullable()
          .meta({
            description:
              '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
          })
          .exactOptional(),
        withholding_tax_entry_method: z
          .enum(['in', 'out'])
          .meta({ description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）' }),
        include_amount_brought_forward: z
          .boolean()
          .meta({
            description:
              '繰越金額を含めるかどうか（true: 含める、false: 含めない）<br>\n- 含める場合は、amount_brought_forwardに繰越金額を指定することができます。\n- 含める場合でamount_brought_forwardの指定がない場合は、 帳票に指定されたpartner_id, partner_codeに紐づく未決済残高が繰越金額として利用されます。',
          })
          .exactOptional(),
        amount_brought_forward: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(-999999999999n).max(999999999999n))
          .meta({
            description:
              '繰越金額<br>\ninclude_amount_brought_forward に true を指定する場合のみ、指定できます。',
          })
          .exactOptional(),
        invoice_note: z.string().min(0).max(4000).meta({ description: '備考' }).exactOptional(),
        memo: z.string().min(1).max(2000).meta({ description: '社内メモ' }).exactOptional(),
        partner_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854774784n))
          .meta({
            description:
              "取引先ID<br>\n取引先IDと取引先コードはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
          })
          .exactOptional(),
        partner_code: z
          .string()
          .meta({
            description:
              "取引先コード<br>\n取引先コードと取引先IDはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
          })
          .exactOptional(),
        partner_title: z
          .enum(['御中', '様', '(空白)', '（空白）'])
          .meta({
            description:
              '敬称（御中、様、(空白)の3つから選択）\n- [非推奨]全角カッコの（空白）は削除予定です。\n- 全角カッコの（空白）を指定した場合、はレスポンスは、半角カッコの(空白)になります。',
          }),
        partner_address_zipcode: z
          .string()
          .regex(/^[0-9]{3}-?[0-9]{4}$/)
          .min(1)
          .max(10)
          .meta({
            description:
              '郵便番号\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく郵便番号が利用されます。',
          })
          .exactOptional(),
        partner_address_prefecture_code: z
          .int()
          .min(-1)
          .max(46)
          .meta({
            description:
              '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく都道府県コードが利用されます。',
          })
          .exactOptional(),
        partner_address_street_name1: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              '取引先 市区町村・番地\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 市区町村・番地が利用されます。',
          })
          .exactOptional(),
        partner_address_street_name2: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              '取引先 建物名・部屋番号など\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 建物名・部屋番号などが利用されます。',
          })
          .exactOptional(),
        partner_contact_department: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              '取引先部署\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先部署が利用されます。',
          })
          .exactOptional(),
        partner_contact_email_cc: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              '取引先担当者メールアドレス（CC）\n- 入力がない場合、メールテンプレートに指定されたCCが利用されます。\n- カンマ区切りで複数メールアドレスに送付可能です。',
          })
          .exactOptional(),
        partner_contact_email_to: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              '取引先担当者メールアドレス（TO）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者メールアドレスが利用されます。\n- カンマ区切りで複数メールアドレスに送付可能です。',
          })
          .exactOptional(),
        partner_contact_name: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              '取引先担当者名\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者名が利用されます。',
          })
          .exactOptional(),
        partner_display_name: z
          .string()
          .max(255)
          .meta({
            description:
              '取引先宛名\n- 帳票の宛名に利用されます。\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先名称が利用されます。',
          })
          .exactOptional(),
        partner_sending_method: z
          .enum(['email', 'posting', 'email_and_posting'])
          .nullable()
          .meta({
            description:
              '取引先への送付方法\n- 一括送付時に取引先マスタに登録された送付方法以外を利用したい場合に指定します。\n- 入力がない場合、取引先マスタに登録された送付方法で一括送付を行います。',
          })
          .exactOptional(),
        partner_bank_account: z
          .string()
          .max(255)
          .meta({
            description:
              '取引先口座\n- payment_typeがdirect_debitの場合に指定可能です。\n- 入力がない場合またはpayment_typeがtransferの場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先口座が利用されます。',
          })
          .exactOptional(),
        company_contact_name: z
          .string()
          .max(255)
          .meta({ description: '自社担当者(デフォルトは表示ユーザー名が補完されます)' })
          .exactOptional(),
        company_name: z
          .string()
          .max(255)
          .meta({ description: '自社名を上書きする場合に指定します。' })
          .exactOptional(),
        company_description: z
          .string()
          .max(255)
          .meta({ description: '自社説明を上書きする場合に指定します。' })
          .exactOptional(),
        bank_account_to_transfer: z
          .string()
          .max(255)
          .meta({ description: '振込先を上書きする場合に指定します。' })
          .exactOptional(),
        lines: z.array(InvoiceRequestLinesSchema).meta({ description: '請求書の明細行' }),
      }),
    )
    .output(InvoiceResponseSchema),
  putInvoicesIdCancel: oc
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(2147483647),
        ),
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854774784n))
          .meta({ description: '事業所ID' }),
      }),
    )
    .output(InvoiceCancelStatusResponseSchema),
  putInvoicesIdUncancel: oc
    .route({
      method: 'PUT',
      path: '/invoices/{id}/uncancel',
      tags: ['Invoices'],
      summary: '取消された請求書の復元\n',
      description: '指定された取消済み請求書を復元します。',
      successDescription: 'The request has succeeded.',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(2147483647),
        ),
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854774784n))
          .meta({ description: '事業所ID' }),
      }),
    )
    .output(InvoiceCancelStatusResponseSchema),
  getPaymentNotices: oc
    .route({
      method: 'GET',
      path: '/payment_notices',
      tags: ['PaymentNotices'],
      summary: '支払通知書一覧の取得\n',
      successDescription: 'The request has succeeded.',
    })
    .input(
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        payment_notice_number: z.string().min(1).max(255).exactOptional(),
        subject: z.string().min(1).max(255).exactOptional(),
        partner_ids: z.string().max(255).exactOptional(),
        sending_status: z.enum(['sent', 'unsent']).exactOptional(),
        cancel_status: z.enum(['canceled', 'uncanceled']).exactOptional(),
        start_payment_notice_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        end_payment_notice_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        start_collects_on: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        end_collects_on: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(2147483647),
          )
          .exactOptional(),
      }),
    )
    .output(PaymentNoticeIndexResponseSchema),
  postPaymentNotices: oc
    .route({
      method: 'POST',
      path: '/payment_notices',
      tags: ['PaymentNotices'],
      summary: '支払通知書の作成\n',
      description: '支払通知書の作成をします。',
      successStatus: 201,
      successDescription:
        'The request has succeeded and a new resource has been created as a result.',
    })
    .input(PaymentNoticeRequestSchema)
    .output(PaymentNoticeResponseSchema),
  getPaymentNoticesTemplates: oc
    .route({
      method: 'GET',
      path: '/payment_notices/templates',
      tags: ['PaymentNotices'],
      summary: '使用可能な支払通知書の帳票テンプレート一覧の取得\n',
      description: '使用可能な支払通知書の帳票テンプレート一覧を返します。',
      successDescription: 'The request has succeeded.',
    })
    .input(z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
    .output(TemplateIndexResponseSchema),
  getPaymentNoticesId: oc
    .route({
      method: 'GET',
      path: '/payment_notices/{id}',
      tags: ['PaymentNotices'],
      summary: '支払通知書の取得\n',
      description: '指定されたIDの支払通知書を返します。',
      successDescription: 'The request has succeeded.',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(2147483647),
        ),
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    )
    .output(PaymentNoticeShowResponseSchema),
  putPaymentNoticesId: oc
    .route({
      method: 'PUT',
      path: '/payment_notices/{id}',
      tags: ['PaymentNotices'],
      summary: '支払通知書の更新\n',
      description: '支払通知書の更新をします。',
      successDescription: 'The request has succeeded.',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(2147483647),
        ),
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854774784n))
          .meta({ description: '事業所ID' }),
        template_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854774784n))
          .meta({
            description:
              '帳票テンプレートID（指定しない場合、事業所の既定のテンプレートが指定されます。）',
          })
          .exactOptional(),
        payment_notice_number: z
          .string()
          .max(255)
          .meta({
            description:
              '支払通知書番号<br>\n- 採番の設定が、[自動採番する]の場合、指定できません。\n- 採番の設定が、[自動採番する]以外の場合、必須になります。',
          })
          .exactOptional(),
        branch_no: z.int().min(0).max(2147483647).meta({ description: '枝番' }).exactOptional(),
        payment_notice_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .meta({ description: '支払通知書日付' }),
        collects_on: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .meta({ description: '支払予定日' })
          .exactOptional(),
        payment_condition: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: '支払方法' })
          .exactOptional(),
        subject: z.string().min(1).max(255).meta({ description: '件名' }).exactOptional(),
        tax_entry_method: z
          .enum(['in', 'out'])
          .meta({
            description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
          }),
        tax_fraction: z
          .enum(['omit', 'round_up', 'round'])
          .meta({
            description:
              '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
          }),
        line_amount_fraction: z
          .enum(['omit', 'round_up', 'round'])
          .nullable()
          .meta({
            description:
              '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
          })
          .exactOptional(),
        payment_notice_note: z
          .string()
          .min(0)
          .max(4000)
          .meta({ description: '備考' })
          .exactOptional(),
        memo: z.string().min(1).max(2000).meta({ description: '社内メモ' }).exactOptional(),
        partner_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854774784n))
          .meta({
            description:
              "取引先ID<br>\n取引先IDと取引先コードはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
          })
          .exactOptional(),
        partner_code: z
          .string()
          .meta({
            description:
              "取引先コード<br>\n取引先コードと取引先IDはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
          })
          .exactOptional(),
        partner_title: z
          .enum(['御中', '様', '(空白)', '（空白）'])
          .meta({
            description:
              '敬称（御中、様、(空白)の3つから選択）\n- [非推奨]全角カッコの（空白）は削除予定です。\n- 全角カッコの（空白）を指定した場合、はレスポンスは、半角カッコの(空白)になります。',
          }),
        partner_address_zipcode: z
          .string()
          .regex(/^[0-9]{3}-?[0-9]{4}$/)
          .min(1)
          .max(10)
          .meta({
            description:
              '郵便番号\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく郵便番号が利用されます。',
          })
          .exactOptional(),
        partner_address_prefecture_code: z
          .int()
          .min(-1)
          .max(46)
          .meta({
            description:
              '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく都道府県コードが利用されます。',
          })
          .exactOptional(),
        partner_address_street_name1: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              '取引先 市区町村・番地\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 市区町村・番地が利用されます。',
          })
          .exactOptional(),
        partner_address_street_name2: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              '取引先 建物名・部屋番号など\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 建物名・部屋番号などが利用されます。',
          })
          .exactOptional(),
        partner_contact_department: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              '取引先部署\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先部署が利用されます。',
          })
          .exactOptional(),
        partner_contact_name: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              '取引先担当者名\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者名が利用されます。',
          })
          .exactOptional(),
        partner_display_name: z
          .string()
          .max(255)
          .meta({
            description:
              '取引先宛名\n- 帳票の宛名に利用されます。\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先名称が利用されます。',
          })
          .exactOptional(),
        company_contact_name: z
          .string()
          .max(255)
          .meta({ description: '自社担当者(デフォルトは操作者の表示ユーザー名が補完されます)' })
          .exactOptional(),
        company_name: z
          .string()
          .max(255)
          .meta({ description: '自社名を上書きする場合に指定します。' })
          .exactOptional(),
        company_description: z
          .string()
          .max(255)
          .meta({ description: '自社説明を上書きする場合に指定します。' })
          .exactOptional(),
        lines: z.array(PaymentNoticeRequestLinesSchema).meta({ description: '支払通知書の明細行' }),
      }),
    )
    .output(PaymentNoticeResponseSchema),
  putPaymentNoticesIdCancel: oc
    .route({
      method: 'PUT',
      path: '/payment_notices/{id}/cancel',
      tags: ['PaymentNotices'],
      summary: '支払通知書の取消\n',
      description:
        '指定された支払通知書を取消状態にします。\n\n取引が紐づいている場合は取引も削除されます。',
      successDescription: 'The request has succeeded.',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(2147483647),
        ),
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854774784n))
          .meta({ description: '事業所ID' }),
      }),
    )
    .output(PaymentNoticeCancelStatusResponseSchema),
  putPaymentNoticesIdUncancel: oc
    .route({
      method: 'PUT',
      path: '/payment_notices/{id}/uncancel',
      tags: ['PaymentNotices'],
      summary: '取消された支払通知書の復元\n',
      description: '指定された取消済み支払通知書を復元します。',
      successDescription: 'The request has succeeded.',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(2147483647),
        ),
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854774784n))
          .meta({ description: '事業所ID' }),
      }),
    )
    .output(PaymentNoticeCancelStatusResponseSchema),
  getPurchaseOrders: oc
    .route({
      method: 'GET',
      path: '/purchase_orders',
      tags: ['PurchaseOrders'],
      summary: '発注書一覧の取得\n',
      description: '発注書の一覧を返します。',
      successDescription: 'The request has succeeded.',
    })
    .input(
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        purchase_order_number: z.string().min(1).max(255).exactOptional(),
        subject: z.string().min(1).max(255).exactOptional(),
        partner_ids: z.string().max(255).exactOptional(),
        deal_status: z.enum(['registered', 'unregistered']).exactOptional(),
        sending_status: z.enum(['sent', 'unsent']).exactOptional(),
        cancel_status: z.enum(['canceled', 'uncanceled']).exactOptional(),
        payment_status: z.enum(['settled', 'unsettled']).exactOptional(),
        start_purchase_order_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        end_purchase_order_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        start_collects_on: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        end_collects_on: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(2147483647),
          )
          .exactOptional(),
      }),
    )
    .output(PurchaseOrderIndexResponseSchema),
  postPurchaseOrders: oc
    .route({
      method: 'POST',
      path: '/purchase_orders',
      tags: ['PurchaseOrders'],
      summary: '発注書の作成\n',
      description:
        '発注書の作成をします。\n\nissue_date, account_item_id, tax_code, item_id, section_id, tag_ids, segment_1_tag_id, segment_2_tag_id, segment_3_tag_id は、取引登録の下書き保存で利用されます。\n\ntag_idsは10個まで設定可能です。',
      successStatus: 201,
      successDescription:
        'The request has succeeded and a new resource has been created as a result.',
    })
    .input(PurchaseOrderRequestSchema)
    .output(PurchaseOrderResponseSchema),
  getPurchaseOrdersTemplates: oc
    .route({
      method: 'GET',
      path: '/purchase_orders/templates',
      tags: ['PurchaseOrders'],
      summary: '使用可能な発注書の帳票テンプレート一覧の取得\n',
      description: '使用可能な発注書の帳票テンプレート一覧を返します。',
      successDescription: 'The request has succeeded.',
    })
    .input(z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
    .output(TemplateIndexResponseSchema),
  getPurchaseOrdersId: oc
    .route({
      method: 'GET',
      path: '/purchase_orders/{id}',
      tags: ['PurchaseOrders'],
      summary: '発注書の取得\n',
      description: '指定されたIDの発注書を返します。',
      successDescription: 'The request has succeeded.',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(2147483647),
        ),
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    )
    .output(PurchaseOrderShowResponseSchema),
  putPurchaseOrdersId: oc
    .route({
      method: 'PUT',
      path: '/purchase_orders/{id}',
      tags: ['PurchaseOrders'],
      summary: '発注書の更新\n',
      description:
        '発注書の更新をします。\n\nissue_date, account_item_id, tax_code, item_id, section_id, tag_ids, segment_1_tag_id, segment_2_tag_id, segment_3_tag_id は、取引登録の下書き保存で利用されます。\n\ntag_idsは10個まで設定可能です。',
      successDescription: 'The request has succeeded.',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(2147483647),
        ),
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854774784n))
          .meta({ description: '事業所ID' }),
        template_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854774784n))
          .meta({
            description:
              '帳票テンプレートID（指定しない場合、事業所の既定のテンプレートが指定されます。）',
          })
          .exactOptional(),
        purchase_order_number: z
          .string()
          .max(255)
          .meta({
            description:
              '発注書番号<br>\n- 採番の設定が、[自動採番する]の場合、指定できません。\n- 採番の設定が、[自動採番する]以外の場合、必須になります。',
          })
          .exactOptional(),
        branch_no: z.int().min(0).max(2147483647).meta({ description: '枝番' }).exactOptional(),
        purchase_order_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .meta({ description: '発注日' }),
        issue_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .meta({
            description:
              '発生日（取引登録の下書き保存で利用されます。）\n- 入力がない場合、発注日が補完されます。',
          })
          .exactOptional(),
        subject: z.string().min(1).max(255).meta({ description: '件名' }).exactOptional(),
        tax_entry_method: z
          .enum(['in', 'out'])
          .meta({
            description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
          }),
        tax_fraction: z
          .enum(['omit', 'round_up', 'round'])
          .meta({
            description:
              '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
          }),
        line_amount_fraction: z
          .enum(['omit', 'round_up', 'round'])
          .nullable()
          .meta({
            description:
              '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
          })
          .exactOptional(),
        withholding_tax_entry_method: z
          .enum(['in', 'out'])
          .meta({ description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）' }),
        purchase_order_note: z
          .string()
          .min(0)
          .max(4000)
          .meta({ description: '発注書備考' })
          .exactOptional(),
        collects_on: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .meta({
            description:
              '支払予定日\n- 発注日（purchase_order_date）以降の日付を指定してください。',
          })
          .exactOptional(),
        delivery_deadline: z.string().max(255).meta({ description: '納品期限' }).exactOptional(),
        delivery_location: z.string().max(256).meta({ description: '納品場所' }).exactOptional(),
        payment_condition: z.string().max(256).meta({ description: '支払条件' }).exactOptional(),
        memo: z.string().min(1).max(2000).meta({ description: '社内メモ' }).exactOptional(),
        partner_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854774784n))
          .meta({
            description:
              "取引先ID<br>\n取引先IDと取引先コードはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
          })
          .exactOptional(),
        partner_code: z
          .string()
          .meta({
            description:
              "取引先コード<br>\n取引先コードと取引先IDはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
          })
          .exactOptional(),
        partner_title: z
          .enum(['御中', '様', '(空白)', '（空白）'])
          .meta({
            description:
              '敬称（御中、様、(空白)の3つから選択）\n- [非推奨]全角カッコの（空白）は削除予定です。\n- 全角カッコの（空白）を指定した場合、はレスポンスは、半角カッコの(空白)になります。',
          }),
        partner_address_zipcode: z
          .string()
          .regex(/^[0-9]{3}-?[0-9]{4}$/)
          .min(1)
          .max(10)
          .meta({
            description:
              '郵便番号\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく郵便番号が利用されます。',
          })
          .exactOptional(),
        partner_address_prefecture_code: z
          .int()
          .min(-1)
          .max(46)
          .meta({
            description:
              '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく都道府県コードが利用されます。',
          })
          .exactOptional(),
        partner_address_street_name1: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              '取引先 市区町村・番地\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 市区町村・番地が利用されます。',
          })
          .exactOptional(),
        partner_address_street_name2: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              '取引先 建物名・部屋番号など\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 建物名・部屋番号などが利用されます。',
          })
          .exactOptional(),
        partner_contact_department: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              '取引先部署\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先部署が利用されます。',
          })
          .exactOptional(),
        partner_contact_name: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              '取引先担当者名\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者名が利用されます。',
          })
          .exactOptional(),
        partner_display_name: z
          .string()
          .max(255)
          .meta({
            description:
              '取引先宛名\n- 帳票の宛名に利用されます。\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先名称が利用されます。',
          })
          .exactOptional(),
        company_contact_name: z
          .string()
          .max(255)
          .meta({ description: '自社担当者(デフォルトは表示ユーザー名が補完されます)' })
          .exactOptional(),
        company_name: z
          .string()
          .max(255)
          .meta({ description: '自社名を上書きする場合に指定します。' })
          .exactOptional(),
        company_description: z
          .string()
          .max(255)
          .meta({ description: '自社説明を上書きする場合に指定します。' })
          .exactOptional(),
        lines: z.array(PurchaseOrderRequestLinesSchema).meta({ description: '発注書の明細行' }),
      }),
    )
    .output(PurchaseOrderResponseSchema),
  putPurchaseOrdersIdCancel: oc
    .route({
      method: 'PUT',
      path: '/purchase_orders/{id}/cancel',
      tags: ['PurchaseOrders'],
      summary: '発注書の取消\n',
      description:
        '指定された発注書を取消状態にします。\n\n取引が紐づいている場合は取引も削除されます。',
      successDescription: 'The request has succeeded.',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(2147483647),
        ),
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854774784n))
          .meta({ description: '事業所ID' }),
      }),
    )
    .output(PurchaseOrderCancelStatusResponseSchema),
  putPurchaseOrdersIdUncancel: oc
    .route({
      method: 'PUT',
      path: '/purchase_orders/{id}/uncancel',
      tags: ['PurchaseOrders'],
      summary: '取消された発注書の復元\n',
      description: '指定された取消済み発注書を復元します。',
      successDescription: 'The request has succeeded.',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(2147483647),
        ),
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854774784n))
          .meta({ description: '事業所ID' }),
      }),
    )
    .output(PurchaseOrderCancelStatusResponseSchema),
  getQuotations: oc
    .route({
      method: 'GET',
      path: '/quotations',
      tags: ['Quotations'],
      summary: '見積書一覧の取得\n',
      successDescription: 'The request has succeeded.',
    })
    .input(
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        quotation_number: z.string().min(1).max(255).exactOptional(),
        subject: z.string().min(1).max(255).exactOptional(),
        partner_ids: z.string().max(255).exactOptional(),
        sending_status: z.enum(['sent', 'unsent']).exactOptional(),
        cancel_status: z.enum(['canceled', 'uncanceled']).exactOptional(),
        start_quotation_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        end_quotation_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        start_expiration_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        end_expiration_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(2147483647),
          )
          .exactOptional(),
        sales_management_origin: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(QuotationIndexResponseSchema),
  postQuotations: oc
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
    .output(QuotationResponseSchema),
  getQuotationsTemplates: oc
    .route({
      method: 'GET',
      path: '/quotations/templates',
      tags: ['Quotations'],
      summary: '使用可能な見積書の帳票テンプレート一覧の取得\n',
      description: '使用可能な見積書の帳票テンプレート一覧を返します。',
      successDescription: 'The request has succeeded.',
    })
    .input(z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
    .output(TemplateIndexResponseSchema),
  getQuotationsId: oc
    .route({
      method: 'GET',
      path: '/quotations/{id}',
      tags: ['Quotations'],
      summary: '見積書の取得\n',
      description: '指定されたIDの見積書を返します。',
      successDescription: 'The request has succeeded.',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(2147483647),
        ),
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    )
    .output(QuotationShowResponseSchema),
  putQuotationsId: oc
    .route({
      method: 'PUT',
      path: '/quotations/{id}',
      tags: ['Quotations'],
      summary: '見積書の更新\n',
      description: '見積書の更新をします。',
      successDescription: 'The request has succeeded.',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(2147483647),
        ),
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854774784n))
          .meta({ description: '事業所ID' }),
        template_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854774784n))
          .meta({
            description:
              '帳票テンプレートID（指定しない場合、事業所の既定のテンプレートが指定されます。）',
          })
          .exactOptional(),
        quotation_number: z
          .string()
          .max(255)
          .meta({
            description:
              '見積書番号<br>\n- 採番の設定が、[自動採番する]の場合、指定できません。\n- 採番の設定が、[自動採番する]以外の場合、必須になります。',
          })
          .exactOptional(),
        branch_no: z.int().min(0).max(2147483647).meta({ description: '枝番' }).exactOptional(),
        quotation_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .meta({ description: '見積日' }),
        expiration_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .meta({ description: '有効期限' })
          .exactOptional(),
        delivery_deadline: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: '納品期限' })
          .exactOptional(),
        delivery_location: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: '納品場所' })
          .exactOptional(),
        subject: z.string().min(1).max(255).meta({ description: '件名' }).exactOptional(),
        tax_entry_method: z
          .enum(['in', 'out'])
          .meta({
            description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
          }),
        tax_fraction: z
          .enum(['omit', 'round_up', 'round'])
          .meta({
            description:
              '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
          }),
        line_amount_fraction: z
          .enum(['omit', 'round_up', 'round'])
          .nullable()
          .meta({
            description:
              '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
          })
          .exactOptional(),
        withholding_tax_entry_method: z
          .enum(['in', 'out'])
          .meta({ description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）' }),
        quotation_note: z.string().min(0).max(4000).meta({ description: '備考' }).exactOptional(),
        memo: z.string().min(1).max(2000).meta({ description: '社内メモ' }).exactOptional(),
        partner_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854774784n))
          .meta({
            description:
              "取引先ID<br>\n取引先IDと取引先コードはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
          })
          .exactOptional(),
        partner_code: z
          .string()
          .meta({
            description:
              "取引先コード<br>\n取引先コードと取引先IDはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
          })
          .exactOptional(),
        partner_title: z
          .enum(['御中', '様', '(空白)', '（空白）'])
          .meta({
            description:
              '敬称（御中、様、(空白)の3つから選択）\n- [非推奨]全角カッコの（空白）は削除予定です。\n- 全角カッコの（空白）を指定した場合、はレスポンスは、半角カッコの(空白)になります。',
          }),
        partner_address_zipcode: z
          .string()
          .regex(/^[0-9]{3}-?[0-9]{4}$/)
          .min(1)
          .max(10)
          .meta({
            description:
              '郵便番号\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく郵便番号が利用されます。',
          })
          .exactOptional(),
        partner_address_prefecture_code: z
          .int()
          .min(-1)
          .max(46)
          .meta({
            description:
              '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく都道府県コードが利用されます。',
          })
          .exactOptional(),
        partner_address_street_name1: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              '取引先 市区町村・番地\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 市区町村・番地が利用されます。',
          })
          .exactOptional(),
        partner_address_street_name2: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              '取引先 建物名・部屋番号など\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 建物名・部屋番号などが利用されます。',
          })
          .exactOptional(),
        partner_contact_department: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              '取引先部署\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先部署が利用されます。',
          })
          .exactOptional(),
        partner_contact_email_cc: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              '取引先担当者メールアドレス（CC）\n- 入力がない場合、メールテンプレートに指定されたCCが利用されます。\n- カンマ区切りで複数メールアドレスに送付可能です。',
          })
          .exactOptional(),
        partner_contact_email_to: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              '取引先担当者メールアドレス（TO）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者メールアドレスが利用されます。\n- カンマ区切りで複数メールアドレスに送付可能です。',
          })
          .exactOptional(),
        partner_contact_name: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              '取引先担当者名\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者名が利用されます。',
          })
          .exactOptional(),
        partner_display_name: z
          .string()
          .max(255)
          .meta({
            description:
              '取引先宛名\n- 帳票の宛名に利用されます。\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先名称が利用されます。',
          })
          .exactOptional(),
        partner_sending_method: z
          .enum(['email', 'posting', 'email_and_posting'])
          .nullable()
          .meta({
            description:
              '取引先への送付方法\n- 一括送付時に取引先マスタに登録された送付方法以外を利用したい場合に指定します。\n- 入力がない場合、取引先マスタに登録された送付方法で一括送付を行います。',
          })
          .exactOptional(),
        company_contact_name: z
          .string()
          .max(255)
          .meta({ description: '自社担当者(デフォルトは操作者の表示ユーザー名が補完されます)' })
          .exactOptional(),
        company_name: z
          .string()
          .max(255)
          .meta({ description: '自社名を上書きする場合に指定します。' })
          .exactOptional(),
        company_description: z
          .string()
          .max(255)
          .meta({ description: '自社説明を上書きする場合に指定します。。' })
          .exactOptional(),
        lines: z.array(QuotationRequestLinesSchema).meta({ description: '見積書の明細行' }),
      }),
    )
    .output(QuotationResponseSchema),
  putQuotationsIdCancel: oc
    .route({
      method: 'PUT',
      path: '/quotations/{id}/cancel',
      tags: ['Quotations'],
      summary: '見積書の取消\n',
      description: '指定された見積書を取消状態にします。',
      successDescription: 'The request has succeeded.',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(2147483647),
        ),
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854774784n))
          .meta({ description: '事業所ID' }),
      }),
    )
    .output(QuotationCancelStatusResponseSchema),
  putQuotationsIdUncancel: oc
    .route({
      method: 'PUT',
      path: '/quotations/{id}/uncancel',
      tags: ['Quotations'],
      summary: '取消された見積書の復元\n',
      description: '指定された取消済み見積書を復元します。',
      successDescription: 'The request has succeeded.',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(2147483647),
        ),
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854774784n))
          .meta({ description: '事業所ID' }),
      }),
    )
    .output(QuotationCancelStatusResponseSchema),
  getReceipts: oc
    .route({
      method: 'GET',
      path: '/receipts',
      tags: ['Receipts'],
      summary: '領収書一覧の取得\n',
      description: '領収書の一覧を返します。',
      successDescription: 'The request has succeeded.',
    })
    .input(
      z.object({
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
        receipt_number: z.string().min(1).max(255).exactOptional(),
        subject: z.string().min(1).max(255).exactOptional(),
        partner_ids: z.string().max(255).exactOptional(),
        deal_status: z.enum(['registered', 'unregistered']).exactOptional(),
        sending_status: z.enum(['sent', 'unsent']).exactOptional(),
        payment_status: z.enum(['settled', 'unsettled']).exactOptional(),
        cancel_status: z.enum(['canceled', 'uncanceled']).exactOptional(),
        start_receipt_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        end_receipt_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(2147483647),
          )
          .exactOptional(),
      }),
    )
    .output(ReceiptIndexResponseSchema),
  postReceipts: oc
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
    .output(ReceiptResponseSchema),
  getReceiptsTemplates: oc
    .route({
      method: 'GET',
      path: '/receipts/templates',
      tags: ['Receipts'],
      summary: '使用可能な領収書の帳票テンプレート一覧の取得\n',
      description: '使用可能な領収書の帳票テンプレート一覧を返します。',
      successDescription: 'The request has succeeded.',
    })
    .input(z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
    .output(TemplateIndexResponseSchema),
  getReceiptsId: oc
    .route({
      method: 'GET',
      path: '/receipts/{id}',
      tags: ['Receipts'],
      summary: '領収書の取得\n',
      description: '指定されたIDの領収書を返します。',
      successDescription: 'The request has succeeded.',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(2147483647),
        ),
        company_id: z.coerce.bigint().pipe(z.int64().min(1n)),
      }),
    )
    .output(ReceiptShowResponseSchema),
  putReceiptsId: oc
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(2147483647),
        ),
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854774784n))
          .meta({ description: '事業所ID' }),
        template_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854774784n))
          .meta({
            description:
              '帳票テンプレートID（指定しない場合、事業所の既定のテンプレートが指定されます。）',
          })
          .exactOptional(),
        receipt_number: z
          .string()
          .max(255)
          .meta({
            description:
              '領収書番号<br>\n- 採番の設定が、[自動採番する]の場合、指定できません。\n- 採番の設定が、[自動採番する]以外の場合、必須になります。',
          })
          .exactOptional(),
        branch_no: z.int().min(0).max(2147483647).meta({ description: '枝番' }).exactOptional(),
        receipt_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .meta({ description: '領収日' }),
        issue_date: z.iso
          .date()
          .regex(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
          .meta({
            description:
              '発生日（取引登録の下書き保存で利用されます。）\n- 入力がない場合、領収日が補完されます。',
          })
          .exactOptional(),
        subject: z.string().min(1).max(255).meta({ description: '件名' }).exactOptional(),
        tax_entry_method: z
          .enum(['in', 'out'])
          .meta({
            description: '消費税の内税・外税区分（in: 税込表示（内税）、out: 税別表示（外税））',
          }),
        tax_fraction: z
          .enum(['omit', 'round_up', 'round'])
          .meta({
            description:
              '消費税端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
          }),
        line_amount_fraction: z
          .enum(['omit', 'round_up', 'round'])
          .nullable()
          .meta({
            description:
              '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
          })
          .exactOptional(),
        withholding_tax_entry_method: z
          .enum(['in', 'out'])
          .meta({ description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）' }),
        receipt_note: z.string().min(0).max(4000).meta({ description: '備考' }).exactOptional(),
        memo: z.string().min(1).max(2000).meta({ description: '社内メモ' }).exactOptional(),
        partner_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854774784n))
          .meta({
            description:
              "取引先ID<br>\n取引先IDと取引先コードはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
          })
          .exactOptional(),
        partner_code: z
          .string()
          .meta({
            description:
              "取引先コード<br>\n取引先コードと取引先IDはどちらか一方を必ず指定してください。<br>\n<a href='https://support.freee.co.jp/hc/ja/articles/12515437008409-取引先を登録する#:~:text=確認ください。-,取引先役割,-種別' target='_blank'>取引先役割に関してはヘルプページを御覧ください。</a>",
          })
          .exactOptional(),
        partner_title: z
          .enum(['御中', '様', '(空白)', '（空白）'])
          .meta({
            description:
              '敬称（御中、様、(空白)の3つから選択）\n- [非推奨]全角カッコの（空白）は削除予定です。\n- 全角カッコの（空白）を指定した場合、はレスポンスは、半角カッコの(空白)になります。',
          }),
        partner_address_zipcode: z
          .string()
          .regex(/^[0-9]{3}-?[0-9]{4}$/)
          .min(1)
          .max(10)
          .meta({
            description:
              '郵便番号\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく郵便番号が利用されます。',
          })
          .exactOptional(),
        partner_address_prefecture_code: z
          .int()
          .min(-1)
          .max(46)
          .meta({
            description:
              '都道府県コード（-1: 設定しない、0: 北海道、1:青森、2:岩手、3:宮城、4:秋田、5:山形、6:福島、7:茨城、8:栃木、9:群馬、10:埼玉、11:千葉、12:東京、13:神奈川、14:新潟、15:富山、16:石川、17:福井、18:山梨、19:長野、20:岐阜、21:静岡、22:愛知、23:三重、24:滋賀、25:京都、26:大阪、27:兵庫、28:奈良、29:和歌山、30:鳥取、31:島根、32:岡山、33:広島、34:山口、35:徳島、36:香川、37:愛媛、38:高知、39:福岡、40:佐賀、41:長崎、42:熊本、43:大分、44:宮崎、45:鹿児島、46:沖縄）\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく都道府県コードが利用されます。',
          })
          .exactOptional(),
        partner_address_street_name1: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              '取引先 市区町村・番地\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 市区町村・番地が利用されます。',
          })
          .exactOptional(),
        partner_address_street_name2: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              '取引先 建物名・部屋番号など\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先 建物名・部屋番号などが利用されます。',
          })
          .exactOptional(),
        partner_contact_department: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              '取引先部署\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先部署が利用されます。',
          })
          .exactOptional(),
        partner_contact_name: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              '取引先担当者名\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先担当者名が利用されます。',
          })
          .exactOptional(),
        partner_display_name: z
          .string()
          .max(255)
          .meta({
            description:
              '取引先宛名\n- 帳票の宛名に利用されます。\n- 入力がない場合、帳票に指定されたpartner_id, partner_codeに紐づく取引先名称が利用されます。',
          })
          .exactOptional(),
        company_contact_name: z
          .string()
          .max(255)
          .meta({ description: '自社担当者(デフォルトは表示ユーザー名が補完されます)' })
          .exactOptional(),
        company_name: z
          .string()
          .max(255)
          .meta({ description: '自社名を上書きする場合に指定します。' })
          .exactOptional(),
        company_description: z
          .string()
          .max(255)
          .meta({ description: '自社説明を上書きする場合に指定します。' })
          .exactOptional(),
        lines: z.array(ReceiptRequestLinesSchema).meta({ description: '領収書の明細行' }),
      }),
    )
    .output(ReceiptResponseSchema),
  putReceiptsIdCancel: oc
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(2147483647),
        ),
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854774784n))
          .meta({ description: '事業所ID' }),
      }),
    )
    .output(ReceiptCancelStatusResponseSchema),
  putReceiptsIdUncancel: oc
    .route({
      method: 'PUT',
      path: '/receipts/{id}/uncancel',
      tags: ['Receipts'],
      summary: '取消された領収書の復元\n',
      description: '指定された取消済み領収書を復元します。',
      successDescription: 'The request has succeeded.',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(2147483647),
        ),
        company_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(9223372036854774784n))
          .meta({ description: '事業所ID' }),
      }),
    )
    .output(ReceiptCancelStatusResponseSchema),
}
