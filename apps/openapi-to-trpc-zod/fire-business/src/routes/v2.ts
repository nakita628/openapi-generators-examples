import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccountV2Schema,
  ActivitySchema,
  AddressSchema,
  BatchItemInternationalTransferSchema,
  BusinessServiceSchema,
  FxRateSchema,
  LimitSchema,
  NewBatchItemResponseSchema,
  NewPayeesBatchSchema,
  PaymentRequestPaymentSchema,
  PaymentRequestReportSchema,
  PaymentRequestsSentSchema,
  PublicPaymentRequestSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2Accounts: t.procedure
    .output(z.object({ activities: z.array(AccountV2Schema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AccountsIcan: t.procedure
    .input(
      z.object({
        ican: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The ican of the account to retrieve' }),
      }),
    )
    .output(AccountV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2AccountsIcan: t.procedure
    .input(
      z.object({
        ican: z
          .string()
          .meta({ description: 'The unique id for the account', examples: ['12345'] }),
        accountName: z
          .string()
          .meta({
            description: 'This is the name the account will be updated to.',
            examples: ['John Doe'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2AccountsIcanInternationaldetails: t.procedure
    .input(
      z.object({
        ican: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The ican of the account to retrieve' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Activities: t.procedure
    .output(z.object({ activities: z.array(ActivitySchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentrequestsPaymentRequestCodePayments: t.procedure
    .input(
      z.object({
        paymentRequestCode: z
          .string()
          .meta({
            description: 'The unique 8-character code identifying the payment request.',
            examples: ['1234abcd'],
          }),
      }),
    )
    .output(PaymentRequestPaymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentrequestsPaymentRequestCodeReports: t.procedure
    .input(
      z.object({
        paymentRequestCode: z
          .string()
          .meta({
            description: 'The unique 8-character code identifying the payment request.',
            examples: ['1234abcd'],
          }),
      }),
    )
    .output(PaymentRequestReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentrequestsSent: t.procedure.output(PaymentRequestsSentSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2PaymentrequestsPaymentRequestCodePublic: t.procedure
    .input(
      z.object({
        paymentRequestCode: z
          .string()
          .meta({
            description: 'The unique 8-character code identifying the payment request.',
            examples: ['1234abcd'],
          }),
      }),
    )
    .output(PublicPaymentRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2FxRate: t.procedure
    .input(
      z.object({
        sellCurrency: z.string().meta({ description: 'The currency the money is currently in' }),
        buyCurrency: z
          .string()
          .meta({ description: 'The currency the money is being converted to' }),
      }),
    )
    .output(FxRateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Limits: t.procedure.output(LimitSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2WebhooksWebhookIdEventsEventTest: t.procedure
    .input(
      z.object({
        webhookId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The ID of the webhook to test', examples: [32] }),
        event: z
          .enum([
            'LODGEMENT_RECEIVED',
            'PAYMENT_RECEIVED',
            'PAYMENT_REQUEST_PAYMENT_RECEIVED',
            'ACCOUNT_CREATED',
            'CARD_CREATED',
            'CARD_AUTHORISATION',
            'CARD_SETTLEMENT',
            'PAYMENT_REQUEST_PAYMENT_AUTHORISED',
            'PIS_LODGEMENT_RECEIVED',
          ])
          .meta({
            description:
              'The type of event to send. Currently only one event type is associated with each webhook, however this may change in future.',
            examples: ['CARD_AUTHORISATION'],
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Webhooks: t.procedure.output(z.any()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2BatchesBatchUuidNewpayees: t.procedure
    .input(
      z.object({
        batchUuid: z
          .string()
          .meta({
            description: 'The UUID for the batch',
            examples: ['2DF456A-1234-5ABC-BAC0-C0CED23544F1'],
          }),
      }),
    )
    .output(NewPayeesBatchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsPaymentUuid: t.procedure
    .input(
      z.object({
        paymentUuid: z
          .string()
          .meta({
            description: 'The unique id for the transaction.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
      }),
    )
    .output(PaymentRequestPaymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BatchesBatchUuidInternationaltransfers: t.procedure
    .input(
      z.object({
        batchUuid: z
          .string()
          .meta({
            description: 'The uuid of the batch.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
            examples: ['0'],
          })
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The number of records to return. Defaults to 10 - max is 200.',
            examples: ['10'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        total: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'total number of batches returned', examples: [1] })
          .exactOptional(),
        items: z.array(BatchItemInternationalTransferSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BatchesBatchUuidInternationaltransfers: t.procedure
    .input(
      z.object({
        batchUuid: z
          .string()
          .meta({
            description: 'The uuid of the batch.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        icanFrom: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The Fire account ID for the fire.com account the funds are taken from.',
            examples: [2001],
          })
          .exactOptional(),
        payeeId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The ID of the existing payee', examples: [15002] })
          .exactOptional(),
        amount: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The value of the payment in the beneficiary currency. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
            examples: [500],
          })
          .exactOptional(),
        myRef: z
          .string()
          .meta({
            description:
              'The reference on the transaction for your records - not shown to the beneficiary.',
            examples: ['Payment to John Smith for Consultancy in device.'],
          })
          .exactOptional(),
        yourRef: z
          .string()
          .meta({
            description:
              'The reference on the transaction - displayed on the beneficiary bank statement.',
            examples: ['ACME LTD - INV 23434'],
          })
          .exactOptional(),
        paymentReason: z
          .string()
          .meta({
            description:
              'The reason for the payment, used for transaction monitoring purposes. Must be one of Invoice Payment|Salary/Dividend Payment|Expenses|Savings|Other',
            examples: ['Invoice Payment, Salary/Dividend Payment'],
          })
          .exactOptional(),
      }),
    )
    .output(NewBatchItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2BatchesBatchUuidInternationaltransfersItemUuid: t.procedure
    .input(
      z.object({
        batchUuid: z
          .string()
          .meta({
            description: 'The uuid of the batch.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        itemUuid: z.string().meta({ description: 'The uuid of the item to remove.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UsersUserIdAddress: t.procedure
    .input(
      z.object({
        userId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Lists a specific User', examples: [14059] }),
      }),
    )
    .output(AddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Services: t.procedure.output(z.array(BusinessServiceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV2PaymentrequestsPaymentRequestCodeStatus: t.procedure
    .input(
      z.object({
        paymentRequestCode: z
          .string()
          .meta({
            description: 'The code of the payment request to update',
            examples: ['xyzabcde'],
          }),
        status: z
          .string()
          .meta({
            description: 'The status to update the payment request to',
            examples: ['ACTIVE'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
