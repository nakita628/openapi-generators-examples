import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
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
    .input(Schema.toStandardSchemaV1(AuthenticationDataSchema))
    .output(Schema.toStandardSchemaV1(AccessTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Accounts: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ accounts: Schema.optionalKey(Schema.Array(AccountSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Accounts: t.procedure
    .input(Schema.toStandardSchemaV1(NewAccountSchema))
    .output(Schema.toStandardSchemaV1(AccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsIcan: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ican: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'The ican of the account to retrieve' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Cards: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ cards: Schema.optionalKey(Schema.Array(CardSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Cards: t.procedure
    .input(Schema.toStandardSchemaV1(NewCardSchema))
    .output(Schema.toStandardSchemaV1(NewCardResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MeCardsCardIdTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cardId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'The cardid of the card to retrieve the associated transactions',
            }),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'The number of records to return' }),
          ),
          offset: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'The page of records to return' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            total: Schema.optionalKey(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({
                  description: 'The total number of card transactions in the list.',
                  jsonSchemaExamples: [1],
                }),
            ),
            dateRangeTo: Schema.optionalKey(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({
                  description: 'milisecond timestamp of date range to value.',
                  jsonSchemaExamples: [1547744156603],
                }),
            ),
            transactions: Schema.optionalKey(Schema.Array(TransactionSchema)),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MeCardsCardIdBlock: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cardId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'The cardid of the card to block' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MeCardsCardIdUnblock: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cardId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'The cardid of the card to unblock' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Paymentrequests: t.procedure
    .input(Schema.toStandardSchemaV1(NewPaymentRequestSchema))
    .output(Schema.toStandardSchemaV1(PaymentRequestResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentrequestsPaymentRequestCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentRequestCode: Schema.String.annotate({
            description: 'The unique 8-character code identifying the payment request.',
            jsonSchemaExamples: ['1234abcd'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaymentRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Aspsps: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ currency: Schema.optionalKey(Schema.String) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of ASPSPs in the list.',
              jsonSchemaExamples: [10],
            }),
          ),
          aspsps: Schema.optionalKey(Schema.Array(AspspSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Users: t.procedure.output(Schema.toStandardSchemaV1(Schema.Array(UserSchema))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1UsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'Lists a specific User', jsonSchemaExamples: [14059] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Apps: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ applications: Schema.optionalKey(Schema.Array(ApplicationSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Apps: t.procedure
    .input(Schema.toStandardSchemaV1(NewApiApplicationSchema))
    .output(Schema.toStandardSchemaV1(AppCreatedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsApplicationIdPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applicationId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description:
                'The number associated with the app to retrieve the associated permissions',
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ permissions: Schema.optionalKey(Schema.Array(PermissionSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsPermissions: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ permissions: Schema.optionalKey(Schema.Array(PermissionSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Payees: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'The number of records to return. Defaults to 10 - max is 200.',
              }),
          ),
          offset: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
              }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The total number of payees in the list.',
              jsonSchemaExamples: [1],
            }),
          ),
          fundingSources: Schema.optionalKey(Schema.Array(PayeeSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PayeesPayeeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payeeId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'The unique ID of the payee.', jsonSchemaExamples: [346748] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PayeeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PayeesPayeeIdTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payeeId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'The unique ID of the payee.', jsonSchemaExamples: [346748] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'The total number of card transactions in the list.',
                jsonSchemaExamples: [1],
              }),
          ),
          dateRangeTo: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'milisecond timestamp of date range to value.',
                jsonSchemaExamples: [1547744156603],
              }),
          ),
          transactions: Schema.optionalKey(Schema.Array(TransactionSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Directdebits: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ mandateUuid: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'Number of direct debits found', jsonSchemaExamples: [1] }),
          ),
          directdebits: Schema.optionalKey(Schema.Array(DirectDebitSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DirectdebitsDirectDebitUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          directDebitUuid: Schema.String.annotate({
            description: 'The uuid of the direct debit to retrieve.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DirectDebitSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DirectdebitsDirectDebitUuidReject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          directDebitUuid: Schema.String.annotate({
            description: 'The uuid of the direct debit to retrieve.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Mandates: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'Number of direct debits found', jsonSchemaExamples: [1] }),
          ),
          mandates: Schema.optionalKey(Schema.Array(MandateSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MandatesMandateUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mandateUuid: Schema.String.annotate({
            description: 'The uuid of the mandate to retrieve.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MandateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1MandatesMandateUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mandateUuid: Schema.String.annotate({
            description: 'The uuid of the mandate to update.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
          alias: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The alias of the mandate',
              jsonSchemaExamples: ['Mandate1'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MandatesMandateUuidCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mandateUuid: Schema.String.annotate({
            description: 'The uuid of the mandate to cancel.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MandatesMandateUuidActivate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mandateUuid: Schema.String.annotate({
            description: 'The uuid of the mandate to activate.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Batches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batchTypes: Schema.optionalKey(
            Schema.Literals([
              'INTERNAL_TRANSFER',
              'BANK_TRANSFER',
              'INTERNATIONAL_TRANSFER',
              'NEW_PAYEE',
            ]).annotate({
              description: 'The type of the batch. Can be one of the listed enums.',
              jsonSchemaExamples: ['INTERNAL_TRANSFER'],
            }),
          ),
          orderBy: Schema.optionalKey(
            Schema.Literal('DATE').annotate({
              description: 'You can order the batches by date. No other options at this time',
              jsonSchemaExamples: ['DATE'],
            }),
          ),
          order: Schema.optionalKey(
            Schema.Literals(['DESC', 'ASC']).annotate({
              description: 'You can order the batches by ascending or descending order.',
              jsonSchemaExamples: ['DESC'],
            }),
          ),
          offset: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
                jsonSchemaExamples: ['0'],
              }),
          ),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'The number of records to return. Defaults to 10 - max is 200.',
                jsonSchemaExamples: ['10'],
              }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'total number of batches returned',
                jsonSchemaExamples: [1],
              }),
          ),
          batchRequests: Schema.optionalKey(Schema.Array(BatchRequestSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Batches: t.procedure
    .input(Schema.toStandardSchemaV1(NewBatchSchema))
    .output(Schema.toStandardSchemaV1(NewBatchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BatchesBatchUuidInternaltransfers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batchUuid: Schema.String.annotate({
            description: 'The uuid of the batch.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
          offset: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
                jsonSchemaExamples: ['0'],
              }),
          ),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'The number of records to return. Defaults to 10 - max is 200.',
                jsonSchemaExamples: ['10'],
              }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'total number of batches returned',
                jsonSchemaExamples: [1],
              }),
          ),
          items: Schema.optionalKey(Schema.Array(BatchItemInternalTransferSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BatchesBatchUuidInternaltransfers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batchUuid: Schema.String.annotate({
            description: 'The uuid of the batch.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
          icanFrom: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'The account ID for the fire.com account the funds are taken from',
                jsonSchemaExamples: [2001],
              }),
          ),
          icanTo: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'The account ID for the fire.com account the funds are directed to',
                jsonSchemaExamples: [3221],
              }),
          ),
          amount: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'The amount of funds to be transferred. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
                jsonSchemaExamples: [10000],
              }),
          ),
          ref: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The reference on the transaction',
              jsonSchemaExamples: ['Moving funds to Operating Account'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NewBatchItemResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BatchesBatchUuidBanktransfers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batchUuid: Schema.String.annotate({
            description: 'The uuid of the batch.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
          offset: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
                jsonSchemaExamples: ['0'],
              }),
          ),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'The number of records to return. Defaults to 10 - max is 200.',
                jsonSchemaExamples: ['10'],
              }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'total number of batches returned',
                jsonSchemaExamples: [1],
              }),
          ),
          items: Schema.optionalKey(Schema.Array(BatchItemBankTransferSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BatchesBatchUuidBanktransfers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batchUuid: Schema.String.annotate({
            description: 'The uuid of the batch.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
          body: Schema.Union([BatchItemBankTransferMode1Schema, BatchItemBankTransferMode2Schema]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NewBatchItemResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BatchesBatchUuidInternaltransfersItemUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batchUuid: Schema.String.annotate({
            description: 'The uuid of the batch.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
          itemUuid: Schema.String.annotate({
            description: 'The uuid of the item to remove.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BatchesBatchUuidBanktransfersItemUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batchUuid: Schema.String.annotate({
            description: 'The uuid of the batch.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
          itemUuid: Schema.String.annotate({ description: 'The uuid of the item to remove.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BatchesBatchUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batchUuid: Schema.String.annotate({
            description: 'The uuid of the batch.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1BatchesBatchUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batchUuid: Schema.String.annotate({
            description: 'The uuid of the batch.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1BatchesBatchUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batchUuid: Schema.String.annotate({
            description: 'The uuid of the batch.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BatchesBatchUuidApprovals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batchUuid: Schema.String.annotate({
            description: 'The uuid of the batch.',
            jsonSchemaExamples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchApproverSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
