import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .output(v.partial(v.object({ activities: v.array(AccountV2Schema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AccountsIcan: t.procedure
    .input(
      v.object({
        ican: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The ican of the account to retrieve'),
        ),
      }),
    )
    .output(AccountV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2AccountsIcan: t.procedure
    .input(
      v.object({
        ican: v.pipe(
          v.string(),
          v.description('The unique id for the account'),
          v.metadata({ examples: ['12345'] }),
        ),
        accountName: v.optional(
          v.pipe(
            v.string(),
            v.description('This is the name the account will be updated to.'),
            v.metadata({ examples: ['John Doe'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2AccountsIcanInternationaldetails: t.procedure
    .input(
      v.object({
        ican: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The ican of the account to retrieve'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Activities: t.procedure
    .output(v.partial(v.object({ activities: v.array(ActivitySchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentrequestsPaymentRequestCodePayments: t.procedure
    .input(
      v.object({
        paymentRequestCode: v.pipe(
          v.string(),
          v.description('The unique 8-character code identifying the payment request.'),
          v.metadata({ examples: ['1234abcd'] }),
        ),
      }),
    )
    .output(PaymentRequestPaymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentrequestsPaymentRequestCodeReports: t.procedure
    .input(
      v.object({
        paymentRequestCode: v.pipe(
          v.string(),
          v.description('The unique 8-character code identifying the payment request.'),
          v.metadata({ examples: ['1234abcd'] }),
        ),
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
      v.object({
        paymentRequestCode: v.pipe(
          v.string(),
          v.description('The unique 8-character code identifying the payment request.'),
          v.metadata({ examples: ['1234abcd'] }),
        ),
      }),
    )
    .output(PublicPaymentRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2FxRate: t.procedure
    .input(
      v.object({
        sellCurrency: v.pipe(v.string(), v.description('The currency the money is currently in')),
        buyCurrency: v.pipe(
          v.string(),
          v.description('The currency the money is being converted to'),
        ),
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
      v.object({
        webhookId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The ID of the webhook to test'),
          v.metadata({ examples: [32] }),
        ),
        event: v.pipe(
          v.picklist([
            'LODGEMENT_RECEIVED',
            'PAYMENT_RECEIVED',
            'PAYMENT_REQUEST_PAYMENT_RECEIVED',
            'ACCOUNT_CREATED',
            'CARD_CREATED',
            'CARD_AUTHORISATION',
            'CARD_SETTLEMENT',
            'PAYMENT_REQUEST_PAYMENT_AUTHORISED',
            'PIS_LODGEMENT_RECEIVED',
          ]),
          v.description(
            'The type of event to send. Currently only one event type is associated with each webhook, however this may change in future.',
          ),
          v.metadata({ examples: ['CARD_AUTHORISATION'] }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Webhooks: t.procedure.output(v.any()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2BatchesBatchUuidNewpayees: t.procedure
    .input(
      v.object({
        batchUuid: v.pipe(
          v.string(),
          v.description('The UUID for the batch'),
          v.metadata({ examples: ['2DF456A-1234-5ABC-BAC0-C0CED23544F1'] }),
        ),
      }),
    )
    .output(NewPayeesBatchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsPaymentUuid: t.procedure
    .input(
      v.object({
        paymentUuid: v.pipe(
          v.string(),
          v.description('The unique id for the transaction.'),
          v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
        ),
      }),
    )
    .output(PaymentRequestPaymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BatchesBatchUuidInternationaltransfers: t.procedure
    .input(
      v.object({
        batchUuid: v.pipe(
          v.string(),
          v.description('The uuid of the batch.'),
          v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
        ),
        offset: v.optional(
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
            ),
            v.description(
              'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
            ),
            v.metadata({ examples: ['0'] }),
          ),
        ),
        limit: v.optional(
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
            ),
            v.description('The number of records to return. Defaults to 10 - max is 200.'),
            v.metadata({ examples: ['10'] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          total: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('total number of batches returned'),
            v.metadata({ examples: [1] }),
          ),
          items: v.array(BatchItemInternationalTransferSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BatchesBatchUuidInternationaltransfers: t.procedure
    .input(
      v.object({
        batchUuid: v.pipe(
          v.string(),
          v.description('The uuid of the batch.'),
          v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
        ),
        icanFrom: v.optional(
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
            ),
            v.description('The Fire account ID for the fire.com account the funds are taken from.'),
            v.metadata({ examples: [2001] }),
          ),
        ),
        payeeId: v.optional(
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
            ),
            v.description('The ID of the existing payee'),
            v.metadata({ examples: [15002] }),
          ),
        ),
        amount: v.optional(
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
            ),
            v.description(
              'The value of the payment in the beneficiary currency. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
            ),
            v.metadata({ examples: [500] }),
          ),
        ),
        myRef: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The reference on the transaction for your records - not shown to the beneficiary.',
            ),
            v.metadata({ examples: ['Payment to John Smith for Consultancy in device.'] }),
          ),
        ),
        yourRef: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The reference on the transaction - displayed on the beneficiary bank statement.',
            ),
            v.metadata({ examples: ['ACME LTD - INV 23434'] }),
          ),
        ),
        paymentReason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The reason for the payment, used for transaction monitoring purposes. Must be one of Invoice Payment|Salary/Dividend Payment|Expenses|Savings|Other',
            ),
            v.metadata({ examples: ['Invoice Payment, Salary/Dividend Payment'] }),
          ),
        ),
      }),
    )
    .output(NewBatchItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2BatchesBatchUuidInternationaltransfersItemUuid: t.procedure
    .input(
      v.object({
        batchUuid: v.pipe(
          v.string(),
          v.description('The uuid of the batch.'),
          v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
        ),
        itemUuid: v.pipe(v.string(), v.description('The uuid of the item to remove.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UsersUserIdAddress: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Lists a specific User'),
          v.metadata({ examples: [14059] }),
        ),
      }),
    )
    .output(AddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Services: t.procedure.output(v.array(BusinessServiceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV2PaymentrequestsPaymentRequestCodeStatus: t.procedure
    .input(
      v.object({
        paymentRequestCode: v.pipe(
          v.string(),
          v.description('The code of the payment request to update'),
          v.metadata({ examples: ['xyzabcde'] }),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description('The status to update the payment request to'),
            v.metadata({ examples: ['ACTIVE'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
