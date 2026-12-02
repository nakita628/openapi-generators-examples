import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DeliverySlipCancelStatusResponseSchema,
  DeliverySlipIndexResponseSchema,
  DeliverySlipRequestLinesSchema,
  DeliverySlipRequestSchema,
  DeliverySlipResponseSchema,
  DeliverySlipShowResponseSchema,
  TemplateIndexResponseSchema,
} from '../components'

export const getDeliverySlips = os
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
      sales_management_origin: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(DeliverySlipIndexResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeliverySlips = os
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
  .output(DeliverySlipResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeliverySlipsTemplates = os
  .route({
    method: 'GET',
    path: '/delivery_slips/templates',
    tags: ['DeliverySlips'],
    summary: '使用可能な納品書の帳票テンプレート一覧の取得\n',
    description: '使用可能な納品書の帳票テンプレート一覧を返します。',
    successDescription: 'The request has succeeded.',
  })
  .input(z.object({ company_id: z.coerce.bigint().pipe(z.int64().min(1n)) }))
  .output(TemplateIndexResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeliverySlipsId = os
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
  .output(DeliverySlipShowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDeliverySlipsId = os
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
          description: '金額端数の計算方法（omit: 切り捨て、round_up: 切り上げ、round: 四捨五入）',
        })
        .exactOptional(),
      withholding_tax_entry_method: z
        .enum(['in', 'out'])
        .meta({ description: '源泉徴収の計算方法（in: 税込み価格で計算、out: 税別価格で計算）' }),
      delivery_slip_note: z.string().min(0).max(4000).meta({ description: '備考' }).exactOptional(),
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
  .output(DeliverySlipResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDeliverySlipsIdCancel = os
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
  .output(DeliverySlipCancelStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDeliverySlipsIdUncancel = os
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
  .output(DeliverySlipCancelStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
