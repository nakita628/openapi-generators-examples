import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreatePaymentDraftPaymentResponseSchema,
  CreatePaymentDraftRequestSchema,
  CreatePaymentDraftResponseSchema,
  CurrencySchema,
  PaymentDraftResponseSchema,
  PaymentDraftsResponseSchema,
  PaymentReceiverSchema,
  TransferReasonCodeSchema,
} from '../components'

const t = initTRPC.create()

export const paymentDraftsRouter = t.router({
  getPaymentDrafts: t.procedure
    .input(v.partial(v.object({ source: v.picklist(['api', 'integration', 'email', 'all']) })))
    .output(PaymentDraftsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentDrafts: t.procedure
    .input(CreatePaymentDraftRequestSchema)
    .output(CreatePaymentDraftResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentDraftsPaymentDraftId: t.procedure
    .input(
      v.object({
        payment_draft_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(PaymentDraftResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePaymentDraftsPaymentDraftId: t.procedure
    .input(
      v.object({
        payment_draft_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPaymentDraftsPaymentDraftId: t.procedure
    .input(
      v.object({
        payment_draft_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        title: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
            v.description('The title of the payment draft. To clear the title, provide `null`.'),
          ),
        ),
        schedule_for: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.description(
              'The scheduled date of the payment draft in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n\n:::note\nThe date must be in the future.\n:::\n\nTo clear the scheduled date, provide `null`.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentDraftsPaymentDraftIdPayments: t.procedure
    .input(
      v.object({
        payment_draft_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        account_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'The ID of the account to pay from. \n\n:::note\nYou can specify only one account ID for multiple payments in the same payment draft.\n:::',
          ),
        ),
        receiver: PaymentReceiverSchema,
        amount: v.pipe(
          v.pipe(v.number(), v.gtValue(0)),
          v.description('The amount of the payment.'),
        ),
        currency: CurrencySchema,
        reference: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description(
            'The reference for the payment.\nA piece of text or number you provide to help identify what the payment relates to.\nIt can be used, for example, for reconciliation or tracking purposes.\n\nYou might include an invoice number, account or transaction ID, or any other reference meaningful to you.',
          ),
        ),
        charge_bearer: v.optional(
          v.pipe(
            v.picklist(['shared', 'debtor']),
            v.description(
              'The party that should bear the transaction fees related to the selected transaction route if applied.\nPossible options are: \n\n| Value | Description |\n| --- | --- |\n| **`shared`** | Also known as **SHA**. The transaction route fees are split between the sender and the recipient. The sender pays the fees charged by their bank, while the recipient pays the fees charged by the receiving and any intermediary banks. |\n| **`debtor`** | Also known as **OUR**. The sender pays all explicit transaction fees. |\n\n:::note\n- This field is not supported for [bulk payments](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts#use-cases).\n- Some transactions with fees might not support charge bearer selection.\n  If this is the case, the request will return an error.\n  To proceed with the default fee handling, remove this field from your request and try again.\n:::',
            ),
          ),
        ),
        transfer_reason_code: v.optional(TransferReasonCodeSchema),
      }),
    )
    .output(CreatePaymentDraftPaymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePaymentDraftsPaymentDraftIdPaymentsPaymentId: t.procedure
    .input(
      v.object({
        payment_draft_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        payment_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPaymentDraftsPaymentDraftIdPaymentsPaymentId: t.procedure
    .input(
      v.object({
        payment_draft_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        payment_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        receiver: v.optional(PaymentReceiverSchema),
        amount: v.optional(
          v.pipe(v.pipe(v.number(), v.gtValue(0)), v.description('The amount of the payment.')),
        ),
        currency: v.optional(CurrencySchema),
        reference: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              'The reference for the payment.\nA piece of text or number you provide to help identify what the payment relates to.\nIt can be used, for example, for reconciliation or tracking purposes.',
            ),
          ),
        ),
        charge_bearer: v.optional(
          v.pipe(
            v.nullable(v.picklist(['shared', 'debtor'])),
            v.description(
              'The party that should bear the transaction fees related to the selected transaction route if applied.\n\n| Value | Description |\n| --- | --- |\n| **`shared`** | Also known as **SHA**. The transaction route fees are split between the sender and the recipient. |\n| **`debtor`** | Also known as **OUR**. The sender pays all explicit transaction fees. |',
            ),
          ),
        ),
        transfer_reason_code: v.optional(TransferReasonCodeSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
