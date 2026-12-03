import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AdvanceReceiptBasicLineParamsSchema,
  AdvanceReceiptCollectionStatusChangeRequestSchema,
  AdvanceReceiptDetailSchema,
  AdvanceReceiptDigestSchema,
  AdvanceReceiptMinimalResponseSchema,
  AdvanceReceiptPeriodicReductionResultSchema,
  AdvanceReceiptReductionLineParamsSchema,
  AdvanceReceiptReductionResultSchema,
  AdvanceReceiptRequestBaseSchema,
  ChargeEmployeeIdSchema,
  ChargeMemberIdSchema,
  InternalMemoSchema,
  PaginationMetaSchema,
  RecurrenceRuleSchema,
  ReportingSectionIdSchema,
  WithCompanyIdSchema,
} from '../components'

const t = initTRPC.create()

export const advanceReceiptsRouter = t.router({
  getAdvanceReceipts: t.procedure
    .input(
      v.object({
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
            v.maxValue(9223372036854775808n),
          ),
          v.metadata({ examples: [1] }),
        ),
        advance_receipt_no: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.metadata({ examples: ['AR211212-00001'] }),
          ),
        ),
        start_advance_receipt_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-01-01'] }),
          ),
        ),
        end_advance_receipt_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-05-01'] }),
          ),
        ),
        start_registered_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-01-01'] }),
          ),
        ),
        end_registered_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-05-01'] }),
          ),
        ),
        start_last_updated_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-01-01'] }),
          ),
        ),
        end_last_updated_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2025-05-01'] }),
          ),
        ),
        'customer_ids[]': v.optional(
          v.array(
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
                v.maxValue(9223372036854775808n),
              ),
              v.metadata({ examples: [12345] }),
            ),
          ),
        ),
        'charge_employee_ids[]': v.optional(
          v.array(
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
                v.maxValue(9223372036854775808n),
              ),
              v.metadata({ examples: [1001] }),
            ),
          ),
        ),
        'charge_member_ids[]': v.optional(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.codePoints(26)),
              v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
            ),
          ),
        ),
        'business_ids[]': v.optional(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.codePoints(26)),
              v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
            ),
          ),
        ),
        billing_status: v.optional(
          v.pipe(
            v.picklist(['not_billed', 'partially_billed', 'billed', 'none']),
            v.metadata({ examples: ['not_billed'] }),
          ),
        ),
        collection_status: v.optional(
          v.pipe(
            v.picklist(['not_settled', 'partially_settled', 'settled', 'invalidated', 'none']),
            v.metadata({ examples: ['not_settled'] }),
          ),
        ),
        canceled: v.optional(v.boolean(), false),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100),
          ),
          20,
        ),
        offset: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(2147483647),
          ),
          0,
        ),
      }),
    )
    .output(
      v.strictObject({
        advance_receipts: v.pipe(v.array(AdvanceReceiptDigestSchema), v.description('前受金一覧')),
        meta: v.pipe(PaginationMetaSchema, v.description('ページネーション情報')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdvanceReceipts: t.procedure
    .input(
      v.intersect([
        WithCompanyIdSchema,
        v.pipe(
          v.strictObject({}),
          v.check((input) =>
            [
              'account_item_id',
              'advance_receipt_date',
              'billing_partner_id',
              'bills_on',
              'business_id',
              'collecting_partner_id',
              'collection_method_type',
              'collects_on',
              'customer_id',
              'lines',
            ].every((key) => Object.hasOwn(input, key)),
          ),
        ),
        AdvanceReceiptRequestBaseSchema,
      ]),
    )
    .output(AdvanceReceiptMinimalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdvanceReceiptsId: t.procedure
    .input(
      v.object({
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
            v.maxValue(9223372036854775808n),
          ),
          v.metadata({ examples: [1] }),
        ),
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
      }),
    )
    .output(AdvanceReceiptDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdvanceReceiptsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
        body: v.intersect([
          WithCompanyIdSchema,
          v.partial(
            v.strictObject({
              account_item_id: v.pipe(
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
                  v.maxValue(9223372036854775808n),
                ),
                v.description('勘定科目ID'),
                v.metadata({ examples: [12345] }),
              ),
              accounting_reporting_section_id: v.pipe(
                v.nullable(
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
                    v.maxValue(9223372036854775808n),
                  ),
                ),
                v.description('会計計上部門ID<br>\n※ 親部門のIDは指定できません'),
                v.metadata({ examples: [67890] }),
              ),
              advance_receipt_date: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description('前受金発生日'),
                v.metadata({ examples: ['2024-01-31'] }),
              ),
              business_id: v.pipe(
                v.pipe(v.string(), v.codePoints(26)),
                v.description('案件ID'),
                v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
              ),
              charge_employee_id: ChargeEmployeeIdSchema,
              charge_member_id: ChargeMemberIdSchema,
              customer_id: v.pipe(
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
                  v.maxValue(9223372036854775808n),
                ),
                v.description('顧客の取引先ID'),
                v.metadata({ examples: [1001] }),
              ),
              customer_order_no: v.pipe(
                v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
                v.description('顧客注文No.'),
                v.metadata({ examples: ['C-PO-20211212-001'] }),
              ),
              internal_memo: InternalMemoSchema,
              internal_subject: v.pipe(
                v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
                v.description('前受金タイトル'),
                v.metadata({ examples: ['前受金サンプル案件'] }),
              ),
              item_tag_id: v.pipe(
                v.nullable(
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
                    v.maxValue(9223372036854775808n),
                  ),
                ),
                v.description('会計品目タグID'),
                v.metadata({ examples: [2001] }),
              ),
              lines: v.pipe(
                v.pipe(
                  v.array(AdvanceReceiptBasicLineParamsSchema),
                  v.minLength(1),
                  v.maxLength(500),
                ),
                v.description('明細リスト'),
              ),
              memo_tags: v.pipe(
                v.nullable(
                  v.array(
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
                        v.maxValue(9223372036854775808n),
                      ),
                      v.metadata({ examples: [3001] }),
                    ),
                  ),
                ),
                v.description('メモタグID'),
              ),
              reporting_section_id: ReportingSectionIdSchema,
              segment_tag_1_id: v.pipe(
                v.nullable(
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
                    v.maxValue(9223372036854775808n),
                  ),
                ),
                v.description('セグメントタグ1のID'),
                v.metadata({ examples: [12345] }),
              ),
              segment_tag_2_id: v.pipe(
                v.nullable(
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
                    v.maxValue(9223372036854775808n),
                  ),
                ),
                v.description('セグメントタグ2のID'),
                v.metadata({ examples: [12345] }),
              ),
              segment_tag_3_id: v.pipe(
                v.nullable(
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
                    v.maxValue(9223372036854775808n),
                  ),
                ),
                v.description('セグメントタグ3のID'),
                v.metadata({ examples: [12345] }),
              ),
            }),
          ),
        ]),
      }),
    )
    .output(AdvanceReceiptMinimalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdvanceReceiptsIdCancellation: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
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
            v.maxValue(9223372036854775808n),
          ),
          v.description('事業所ID'),
          v.metadata({ examples: [1] }),
        ),
      }),
    )
    .output(AdvanceReceiptMinimalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdvanceReceiptsIdReduction: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
        body: v.intersect([
          WithCompanyIdSchema,
          v.strictObject({
            revenue_recognition_date: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
              v.description('売上日'),
              v.metadata({ examples: ['2024-01-31'] }),
            ),
            customer_id: v.pipe(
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
                v.maxValue(9223372036854775808n),
              ),
              v.description('顧客の取引先ID'),
              v.metadata({ examples: [1001] }),
            ),
            business_id: v.optional(
              v.pipe(
                v.nullable(v.pipe(v.string(), v.codePoints(26))),
                v.description('案件ID'),
                v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
              ),
            ),
            subject: v.optional(
              v.pipe(
                v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
                v.description('売上タイトル'),
                v.metadata({ examples: ['売上サンプル案件'] }),
              ),
            ),
            customer_order_no: v.optional(
              v.pipe(
                v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
                v.description('顧客注文No.'),
                v.metadata({ examples: ['C-PO-20211212-001'] }),
              ),
            ),
            charge_employee_id: v.optional(ChargeEmployeeIdSchema),
            charge_member_id: v.optional(ChargeMemberIdSchema),
            reporting_section_id: v.optional(ReportingSectionIdSchema),
            internal_memo: v.optional(InternalMemoSchema),
            sales_order_id: v.optional(
              v.pipe(
                v.nullable(v.pipe(v.string(), v.codePoints(26))),
                v.description('受注ID'),
                v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
              ),
            ),
            delivery_id: v.optional(
              v.pipe(
                v.nullable(v.pipe(v.string(), v.codePoints(26))),
                v.description('納品ID'),
                v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
              ),
            ),
            lines: v.pipe(
              v.pipe(
                v.array(AdvanceReceiptReductionLineParamsSchema),
                v.minLength(1),
                v.maxLength(500),
              ),
              v.description('明細リスト'),
            ),
          }),
        ]),
      }),
    )
    .output(AdvanceReceiptReductionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdvanceReceiptsIdPeriodicReduction: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
        body: v.intersect([
          WithCompanyIdSchema,
          v.strictObject({
            customer_id: v.pipe(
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
                v.maxValue(9223372036854775808n),
              ),
              v.description('顧客の取引先ID'),
              v.metadata({ examples: [1001] }),
            ),
            recurrence_rule: RecurrenceRuleSchema,
            business_id: v.optional(
              v.pipe(
                v.nullable(v.pipe(v.string(), v.codePoints(26))),
                v.description('案件ID'),
                v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
              ),
            ),
            subject: v.optional(
              v.pipe(
                v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
                v.description('定期売上タイトル'),
                v.metadata({ examples: ['サンプル案件定期売上の件'] }),
              ),
            ),
            customer_order_no: v.optional(
              v.pipe(
                v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
                v.description('顧客注文No.'),
                v.metadata({ examples: ['C-PO-20211212-001'] }),
              ),
            ),
            charge_employee_id: v.optional(ChargeEmployeeIdSchema),
            charge_member_id: v.optional(ChargeMemberIdSchema),
            reporting_section_id: v.optional(ReportingSectionIdSchema),
            internal_memo: v.optional(InternalMemoSchema),
            lines: v.pipe(
              v.pipe(v.array(AdvanceReceiptReductionLineParamsSchema), v.minLength(1)),
              v.description('明細リスト'),
            ),
          }),
        ]),
      }),
    )
    .output(AdvanceReceiptPeriodicReductionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdvanceReceiptsIdCollectionStatus: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.string(), v.codePoints(26)),
          v.metadata({ examples: ['01JPP4FD1CVQWCDSWA90VE1ZTM'] }),
        ),
        body: AdvanceReceiptCollectionStatusChangeRequestSchema,
      }),
    )
    .output(AdvanceReceiptMinimalResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
