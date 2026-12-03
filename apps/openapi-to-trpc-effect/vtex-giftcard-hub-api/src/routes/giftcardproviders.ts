import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { Cart2Schema, CartSchema, ClientSchema, OrderInfoSchema } from '../components'

const t = initTRPC.create()

export const giftcardprovidersRouter = t.router({
  getGiftcardproviders: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putGiftcardprovidersGiftCardProviderID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardProviderID: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('insert identifier here')),
          ),
          appKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Credential provided by the merchant that VTEX will use for identification',
            }),
          ),
          appToken: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Credential provided by the merchant that VTEX will use for identification',
            }),
          ),
          cancelEnabled: Schema.Boolean.annotate({
            description:
              'It says if it is possible to cancel the transaction, generated through the provider',
          }),
          oauthProvider: Schema.String.annotate({ description: "Provider's authentication" }),
          preAuthEnabled: Schema.Boolean.annotate({
            description:
              'Related to the pre-authorization that can happen on the transaction generated through the provider',
          }),
          serviceUrl: Schema.String.annotate({ description: 'URL from the provider' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGiftcardprovidersGiftCardProviderID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardProviderID: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('insert identifier here')),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGiftcardprovidersGiftCardProviderIDGiftcards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardProviderID: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('insert identifier here')),
          ),
          caption: Schema.String,
          emissionDate: Schema.String,
          expiringDate: Schema.String,
          multipleCredits: Schema.Boolean,
          multipleRedemptions: Schema.Boolean,
          profileId: Schema.String,
          relationName: Schema.String,
          restrictedToOwner: Schema.Boolean,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGiftcardprovidersGiftCardProviderIDGiftcardsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardProviderID: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('insert example here')),
          ),
          cart: CartSchema,
          client: ClientSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardProviderID: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('insert identifier here')),
          ),
          giftCardID: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('6'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardProviderID: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('insert identifier here')),
          ),
          giftCardID: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('6'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardProviderID: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('insert identifier here')),
          ),
          giftCardID: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('6'))),
          description: Schema.String,
          operation: Schema.String,
          orderInfo: OrderInfoSchema,
          redemptionCode: Schema.NullOr(Schema.String),
          redemptionToken: Schema.NullOr(Schema.String),
          requestId: Schema.String,
          value: Schema.Number,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardProviderID: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('insert identifier here')),
          ),
          giftCardID: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('6'))),
          tId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('b47690'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellations:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            giftCardProviderID: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('insert identifier here')),
            ),
            giftCardID: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('6'))),
            tId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('b47690'))),
            requestId: Schema.String,
            value: Schema.Number,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardProviderID: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('insert identifier here')),
          ),
          giftCardID: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('6'))),
          tId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('b47690'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardProviderID: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('insert identifier here')),
          ),
          giftCardID: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('6'))),
          tId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('b47690'))),
          cart: Cart2Schema,
          client: ClientSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardProviderID: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('insert identifier here')),
          ),
          giftCardID: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('6'))),
          transactionID: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('b47690'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDAuthorization:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            giftCardProviderID: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('insert identifier here')),
            ),
            giftCardID: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('6'))),
            transactionID: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('b47690'))),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getGiftcardprovidersGiftCardProviderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          giftCardProviderId: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('insert identifier here')),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
