import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AccessTokenSchema,
  AccountSchema,
  AppCreatedSchema,
  ApplicationSchema,
  AspspSchema,
  AuthenticationDataSchema,
  BatchApproverSchema,
  BatchItemBankTransferMode1Schema,
  BatchItemBankTransferMode2Schema,
  BatchItemBankTransferSchema,
  BatchItemInternalTransferSchema,
  BatchRequestSchema,
  BatchSchema,
  CardSchema,
  DirectDebitSchema,
  MandateSchema,
  NewAccountSchema,
  NewApiApplicationSchema,
  NewBatchItemResponseSchema,
  NewBatchResponseSchema,
  NewBatchSchema,
  NewCardResponseSchema,
  NewCardSchema,
  NewPaymentRequestSchema,
  PayeeSchema,
  PaymentRequestResponseSchema,
  PaymentRequestSchema,
  PermissionSchema,
  TransactionSchema,
  UserSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1AppsAccesstokens: t.procedure
    .input(AuthenticationDataSchema)
    .output(AccessTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Accounts: t.procedure
    .output(v.partial(v.object({ accounts: v.array(AccountSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Accounts: t.procedure
    .input(NewAccountSchema)
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsIcan: t.procedure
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
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Cards: t.procedure.output(v.partial(v.object({ cards: v.array(CardSchema) }))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Cards: t.procedure
    .input(NewCardSchema)
    .output(NewCardResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MeCardsCardIdTransactions: t.procedure
    .input(
      v.object({
        cardId: v.pipe(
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
          v.description('The cardid of the card to retrieve the associated transactions'),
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
            v.description('The number of records to return'),
          ),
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
            v.description('The page of records to return'),
          ),
        ),
      }),
    )
    .output(
      v.array(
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
              v.description('The total number of card transactions in the list.'),
              v.metadata({ examples: [1] }),
            ),
            dateRangeTo: v.pipe(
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
              v.description('milisecond timestamp of date range to value.'),
              v.metadata({ examples: [1547744156603] }),
            ),
            transactions: v.array(TransactionSchema),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MeCardsCardIdBlock: t.procedure
    .input(
      v.object({
        cardId: v.pipe(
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
          v.description('The cardid of the card to block'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MeCardsCardIdUnblock: t.procedure
    .input(
      v.object({
        cardId: v.pipe(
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
          v.description('The cardid of the card to unblock'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Paymentrequests: t.procedure
    .input(NewPaymentRequestSchema)
    .output(PaymentRequestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentrequestsPaymentRequestCode: t.procedure
    .input(
      v.object({
        paymentRequestCode: v.pipe(
          v.string(),
          v.description('The unique 8-character code identifying the payment request.'),
          v.metadata({ examples: ['1234abcd'] }),
        ),
      }),
    )
    .output(PaymentRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Aspsps: t.procedure
    .input(v.partial(v.object({ currency: v.string() })))
    .output(
      v.partial(
        v.object({
          total: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The total number of ASPSPs in the list.'),
            v.metadata({ examples: [10] }),
          ),
          aspsps: v.array(AspspSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Users: t.procedure.output(v.array(UserSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1UsersUserId: t.procedure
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
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Apps: t.procedure
    .output(v.partial(v.object({ applications: v.array(ApplicationSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Apps: t.procedure
    .input(NewApiApplicationSchema)
    .output(AppCreatedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsApplicationIdPermissions: t.procedure
    .input(
      v.object({
        applicationId: v.pipe(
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
            'The number associated with the app to retrieve the associated permissions',
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ permissions: v.array(PermissionSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsPermissions: t.procedure
    .output(v.partial(v.object({ permissions: v.array(PermissionSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Payees: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(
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
          ),
          offset: v.pipe(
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
          ),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          total: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The total number of payees in the list.'),
            v.metadata({ examples: [1] }),
          ),
          fundingSources: v.array(PayeeSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PayeesPayeeId: t.procedure
    .input(
      v.object({
        payeeId: v.pipe(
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
          v.description('The unique ID of the payee.'),
          v.metadata({ examples: [346748] }),
        ),
      }),
    )
    .output(PayeeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PayeesPayeeIdTransactions: t.procedure
    .input(
      v.object({
        payeeId: v.pipe(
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
          v.description('The unique ID of the payee.'),
          v.metadata({ examples: [346748] }),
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
            v.description('The total number of card transactions in the list.'),
            v.metadata({ examples: [1] }),
          ),
          dateRangeTo: v.pipe(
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
            v.description('milisecond timestamp of date range to value.'),
            v.metadata({ examples: [1547744156603] }),
          ),
          transactions: v.array(TransactionSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Directdebits: t.procedure
    .input(v.object({ mandateUuid: v.string() }))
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
            v.description('Number of direct debits found'),
            v.metadata({ examples: [1] }),
          ),
          directdebits: v.array(DirectDebitSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DirectdebitsDirectDebitUuid: t.procedure
    .input(
      v.object({
        directDebitUuid: v.pipe(
          v.string(),
          v.description('The uuid of the direct debit to retrieve.'),
          v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
        ),
      }),
    )
    .output(DirectDebitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DirectdebitsDirectDebitUuidReject: t.procedure
    .input(
      v.object({
        directDebitUuid: v.pipe(
          v.string(),
          v.description('The uuid of the direct debit to retrieve.'),
          v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Mandates: t.procedure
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
            v.description('Number of direct debits found'),
            v.metadata({ examples: [1] }),
          ),
          mandates: v.array(MandateSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MandatesMandateUuid: t.procedure
    .input(
      v.object({
        mandateUuid: v.pipe(
          v.string(),
          v.description('The uuid of the mandate to retrieve.'),
          v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
        ),
      }),
    )
    .output(MandateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1MandatesMandateUuid: t.procedure
    .input(
      v.object({
        mandateUuid: v.pipe(
          v.string(),
          v.description('The uuid of the mandate to update.'),
          v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
        ),
        alias: v.optional(
          v.pipe(
            v.string(),
            v.description('The alias of the mandate'),
            v.metadata({ examples: ['Mandate1'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MandatesMandateUuidCancel: t.procedure
    .input(
      v.object({
        mandateUuid: v.pipe(
          v.string(),
          v.description('The uuid of the mandate to cancel.'),
          v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MandatesMandateUuidActivate: t.procedure
    .input(
      v.object({
        mandateUuid: v.pipe(
          v.string(),
          v.description('The uuid of the mandate to activate.'),
          v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Batches: t.procedure
    .input(
      v.partial(
        v.object({
          batchTypes: v.pipe(
            v.picklist([
              'INTERNAL_TRANSFER',
              'BANK_TRANSFER',
              'INTERNATIONAL_TRANSFER',
              'NEW_PAYEE',
            ]),
            v.description('The type of the batch. Can be one of the listed enums.'),
            v.metadata({ examples: ['INTERNAL_TRANSFER'] }),
          ),
          orderBy: v.pipe(
            v.literal('DATE'),
            v.description('You can order the batches by date. No other options at this time'),
            v.metadata({ examples: ['DATE'] }),
          ),
          order: v.pipe(
            v.picklist(['DESC', 'ASC']),
            v.description('You can order the batches by ascending or descending order.'),
            v.metadata({ examples: ['DESC'] }),
          ),
          offset: v.pipe(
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
          limit: v.pipe(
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
        }),
      ),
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
          batchRequests: v.array(BatchRequestSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Batches: t.procedure
    .input(NewBatchSchema)
    .output(NewBatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BatchesBatchUuidInternaltransfers: t.procedure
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
          items: v.array(BatchItemInternalTransferSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BatchesBatchUuidInternaltransfers: t.procedure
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
            v.description('The account ID for the fire.com account the funds are taken from'),
            v.metadata({ examples: [2001] }),
          ),
        ),
        icanTo: v.optional(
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
            v.description('The account ID for the fire.com account the funds are directed to'),
            v.metadata({ examples: [3221] }),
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
              'The amount of funds to be transferred. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
            ),
            v.metadata({ examples: [10000] }),
          ),
        ),
        ref: v.optional(
          v.pipe(
            v.string(),
            v.description('The reference on the transaction'),
            v.metadata({ examples: ['Moving funds to Operating Account'] }),
          ),
        ),
      }),
    )
    .output(NewBatchItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BatchesBatchUuidBanktransfers: t.procedure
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
          items: v.array(BatchItemBankTransferSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BatchesBatchUuidBanktransfers: t.procedure
    .input(
      v.object({
        batchUuid: v.pipe(
          v.string(),
          v.description('The uuid of the batch.'),
          v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
        ),
        body: v.union([BatchItemBankTransferMode1Schema, BatchItemBankTransferMode2Schema]),
      }),
    )
    .output(NewBatchItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BatchesBatchUuidInternaltransfersItemUuid: t.procedure
    .input(
      v.object({
        batchUuid: v.pipe(
          v.string(),
          v.description('The uuid of the batch.'),
          v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
        ),
        itemUuid: v.pipe(
          v.string(),
          v.description('The uuid of the item to remove.'),
          v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BatchesBatchUuidBanktransfersItemUuid: t.procedure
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
  getV1BatchesBatchUuid: t.procedure
    .input(
      v.object({
        batchUuid: v.pipe(
          v.string(),
          v.description('The uuid of the batch.'),
          v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
        ),
      }),
    )
    .output(BatchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1BatchesBatchUuid: t.procedure
    .input(
      v.object({
        batchUuid: v.pipe(
          v.string(),
          v.description('The uuid of the batch.'),
          v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BatchesBatchUuid: t.procedure
    .input(
      v.object({
        batchUuid: v.pipe(
          v.string(),
          v.description('The uuid of the batch.'),
          v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BatchesBatchUuidApprovals: t.procedure
    .input(
      v.object({
        batchUuid: v.pipe(
          v.string(),
          v.description('The uuid of the batch.'),
          v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
        ),
      }),
    )
    .output(BatchApproverSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
