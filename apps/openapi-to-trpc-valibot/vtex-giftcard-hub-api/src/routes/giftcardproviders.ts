import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { Cart2Schema, CartSchema, ClientSchema, OrderInfoSchema } from '../components'

const t = initTRPC.create()

export const giftcardprovidersRouter = t.router({
  getGiftcardproviders: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putGiftcardprovidersGiftCardProviderID: t.procedure
    .input(
      v.object({
        giftCardProviderID: v.optional(v.string(), 'insert identifier here'),
        appKey: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Credential provided by the merchant that VTEX will use for identification',
            ),
          ),
        ),
        appToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Credential provided by the merchant that VTEX will use for identification',
            ),
          ),
        ),
        cancelEnabled: v.pipe(
          v.boolean(),
          v.description(
            'It says if it is possible to cancel the transaction, generated through the provider',
          ),
        ),
        oauthProvider: v.pipe(v.string(), v.description("Provider's authentication")),
        preAuthEnabled: v.pipe(
          v.boolean(),
          v.description(
            'Related to the pre-authorization that can happen on the transaction generated through the provider',
          ),
        ),
        serviceUrl: v.pipe(v.string(), v.description('URL from the provider')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGiftcardprovidersGiftCardProviderID: t.procedure
    .input(v.object({ giftCardProviderID: v.optional(v.string(), 'insert identifier here') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGiftcardprovidersGiftCardProviderIDGiftcards: t.procedure
    .input(
      v.object({
        giftCardProviderID: v.optional(v.string(), 'insert identifier here'),
        caption: v.string(),
        emissionDate: v.string(),
        expiringDate: v.string(),
        multipleCredits: v.boolean(),
        multipleRedemptions: v.boolean(),
        profileId: v.string(),
        relationName: v.string(),
        restrictedToOwner: v.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGiftcardprovidersGiftCardProviderIDGiftcardsSearch: t.procedure
    .input(
      v.object({
        giftCardProviderID: v.optional(v.string(), 'insert example here'),
        cart: CartSchema,
        client: ClientSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardID: t.procedure
    .input(
      v.object({
        giftCardProviderID: v.optional(v.string(), 'insert identifier here'),
        giftCardID: v.optional(v.string(), '6'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactions: t.procedure
    .input(
      v.object({
        giftCardProviderID: v.optional(v.string(), 'insert identifier here'),
        giftCardID: v.optional(v.string(), '6'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactions: t.procedure
    .input(
      v.object({
        giftCardProviderID: v.optional(v.string(), 'insert identifier here'),
        giftCardID: v.optional(v.string(), '6'),
        description: v.string(),
        operation: v.string(),
        orderInfo: OrderInfoSchema,
        redemptionCode: v.nullable(v.string()),
        redemptionToken: v.nullable(v.string()),
        requestId: v.string(),
        value: v.number(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellations: t.procedure
    .input(
      v.object({
        giftCardProviderID: v.optional(v.string(), 'insert identifier here'),
        giftCardID: v.optional(v.string(), '6'),
        tId: v.optional(v.string(), 'b47690'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellations:
    t.procedure
      .input(
        v.object({
          giftCardProviderID: v.optional(v.string(), 'insert identifier here'),
          giftCardID: v.optional(v.string(), '6'),
          tId: v.optional(v.string(), 'b47690'),
          requestId: v.string(),
          value: v.number(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlements: t.procedure
    .input(
      v.object({
        giftCardProviderID: v.optional(v.string(), 'insert identifier here'),
        giftCardID: v.optional(v.string(), '6'),
        tId: v.optional(v.string(), 'b47690'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlements: t.procedure
    .input(
      v.object({
        giftCardProviderID: v.optional(v.string(), 'insert identifier here'),
        giftCardID: v.optional(v.string(), '6'),
        tId: v.optional(v.string(), 'b47690'),
        cart: Cart2Schema,
        client: ClientSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionID: t.procedure
    .input(
      v.object({
        giftCardProviderID: v.optional(v.string(), 'insert identifier here'),
        giftCardID: v.optional(v.string(), '6'),
        transactionID: v.optional(v.string(), 'b47690'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDAuthorization:
    t.procedure
      .input(
        v.object({
          giftCardProviderID: v.optional(v.string(), 'insert identifier here'),
          giftCardID: v.optional(v.string(), '6'),
          transactionID: v.optional(v.string(), 'b47690'),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getGiftcardprovidersGiftCardProviderId: t.procedure
    .input(v.object({ giftCardProviderId: v.optional(v.string(), 'insert identifier here') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
