import { os } from '@orpc/server'
import * as z from 'zod'
import {
  PaymentNoticeCancelStatusResponseSchema,
  PaymentNoticeIndexResponseSchema,
  PaymentNoticeRequestLinesSchema,
  PaymentNoticeRequestSchema,
  PaymentNoticeResponseSchema,
  PaymentNoticeShowResponseSchema,
  TemplateIndexResponseSchema,
} from '../components'

export const getPaymentNotices = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(2147483647),
        )
        .exactOptional(),
    }),
  )
  .output(PaymentNoticeIndexResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentNotices = os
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
  .output(PaymentNoticeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPaymentNoticesTemplates = os
  .route({
    method: 'GET',
    path: '/payment_notices/templates',
    tags: ['PaymentNotices'],
    summary: '使用可能な支払通知書の帳票テンプレート一覧の取得\n',
    description: '使用可能な支払通知書の帳票テンプレート一覧を返します。',
    successDescription: 'The request has succeeded.',
  })
  .input(z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
  .output(TemplateIndexResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPaymentNoticesId = os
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
  .output(PaymentNoticeShowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPaymentNoticesId = os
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
          description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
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
  .output(PaymentNoticeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPaymentNoticesIdCancel = os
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
  .output(PaymentNoticeCancelStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPaymentNoticesIdUncancel = os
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
  .output(PaymentNoticeCancelStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
