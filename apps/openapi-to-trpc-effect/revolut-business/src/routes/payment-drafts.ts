import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source: Schema.optionalKey(Schema.Literals(['api', 'integration', 'email', 'all'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentDraftsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentDrafts: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePaymentDraftRequestSchema))
    .output(Schema.toStandardSchemaV1(CreatePaymentDraftResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentDraftsPaymentDraftId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ payment_draft_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentDraftResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePaymentDraftsPaymentDraftId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ payment_draft_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPaymentDraftsPaymentDraftId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payment_draft_id: Schema.String.check(Schema.isUUID()),
          title: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({
              description: 'The title of the payment draft. To clear the title, provide `null`.',
            }),
          ),
          schedule_for: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ).annotate({
              description:
                'The scheduled date of the payment draft in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.\n\n:::note\nThe date must be in the future.\n:::\n\nTo clear the scheduled date, provide `null`.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPaymentDraftsPaymentDraftIdPayments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payment_draft_id: Schema.String.check(Schema.isUUID()),
          account_id: Schema.String.check(Schema.isUUID()).annotate({
            description:
              'The ID of the account to pay from. \n\n:::note\nYou can specify only one account ID for multiple payments in the same payment draft.\n:::',
          }),
          receiver: PaymentReceiverSchema,
          amount: Schema.Number.check(Schema.isGreaterThan(0)).annotate({
            description: 'The amount of the payment.',
          }),
          currency: CurrencySchema,
          reference: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({
            description:
              'The reference for the payment.\nA piece of text or number you provide to help identify what the payment relates to.\nIt can be used, for example, for reconciliation or tracking purposes.\n\nYou might include an invoice number, account or transaction ID, or any other reference meaningful to you.',
          }),
          charge_bearer: Schema.optionalKey(
            Schema.Literals(['shared', 'debtor']).annotate({
              description:
                'The party that should bear the transaction fees related to the selected transaction route if applied.\nPossible options are: \n\n| Value | Description |\n| --- | --- |\n| **`shared`** | Also known as **SHA**. The transaction route fees are split between the sender and the recipient. The sender pays the fees charged by their bank, while the recipient pays the fees charged by the receiving and any intermediary banks. |\n| **`debtor`** | Also known as **OUR**. The sender pays all explicit transaction fees. |\n\n:::note\n- This field is not supported for [bulk payments](https://developer.revolut.com/docs/guides/manage-accounts/transfers/payment-drafts#use-cases).\n- Some transactions with fees might not support charge bearer selection.\n  If this is the case, the request will return an error.\n  To proceed with the default fee handling, remove this field from your request and try again.\n:::',
            }),
          ),
          transfer_reason_code: Schema.optionalKey(TransferReasonCodeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreatePaymentDraftPaymentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePaymentDraftsPaymentDraftIdPaymentsPaymentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payment_draft_id: Schema.String.check(Schema.isUUID()),
          payment_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPaymentDraftsPaymentDraftIdPaymentsPaymentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payment_draft_id: Schema.String.check(Schema.isUUID()),
          payment_id: Schema.String.check(Schema.isUUID()),
          receiver: Schema.optionalKey(PaymentReceiverSchema),
          amount: Schema.optionalKey(
            Schema.Number.check(Schema.isGreaterThan(0)).annotate({
              description: 'The amount of the payment.',
            }),
          ),
          currency: Schema.optionalKey(CurrencySchema),
          reference: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description:
                'The reference for the payment.\nA piece of text or number you provide to help identify what the payment relates to.\nIt can be used, for example, for reconciliation or tracking purposes.',
            }),
          ),
          charge_bearer: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['shared', 'debtor'])).annotate({
              description:
                'The party that should bear the transaction fees related to the selected transaction route if applied.\n\n| Value | Description |\n| --- | --- |\n| **`shared`** | Also known as **SHA**. The transaction route fees are split between the sender and the recipient. |\n| **`debtor`** | Also known as **OUR**. The sender pays all explicit transaction fees. |',
            }),
          ),
          transfer_reason_code: Schema.optionalKey(TransferReasonCodeSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
