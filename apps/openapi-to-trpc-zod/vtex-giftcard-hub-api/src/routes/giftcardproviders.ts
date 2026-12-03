import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { Cart2Schema, CartSchema, ClientSchema, OrderInfoSchema } from '../components'

const t = initTRPC.create()

export const giftcardprovidersRouter = t.router({
  getGiftcardproviders: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putGiftcardprovidersGiftCardProviderID: t.procedure
    .input(
      z.object({
        giftCardProviderID: z.string().default('insert identifier here'),
        appKey: z
          .string()
          .meta({
            description:
              'Credential provided by the merchant that VTEX will use for identification',
          })
          .exactOptional(),
        appToken: z
          .string()
          .meta({
            description:
              'Credential provided by the merchant that VTEX will use for identification',
          })
          .exactOptional(),
        cancelEnabled: z
          .boolean()
          .meta({
            description:
              'It says if it is possible to cancel the transaction, generated through the provider',
          }),
        oauthProvider: z.string().meta({ description: "Provider's authentication" }),
        preAuthEnabled: z
          .boolean()
          .meta({
            description:
              'Related to the pre-authorization that can happen on the transaction generated through the provider',
          }),
        serviceUrl: z.string().meta({ description: 'URL from the provider' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGiftcardprovidersGiftCardProviderID: t.procedure
    .input(z.object({ giftCardProviderID: z.string().default('insert identifier here') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGiftcardprovidersGiftCardProviderIDGiftcards: t.procedure
    .input(
      z.object({
        giftCardProviderID: z.string().default('insert identifier here'),
        caption: z.string(),
        emissionDate: z.string(),
        expiringDate: z.string(),
        multipleCredits: z.boolean(),
        multipleRedemptions: z.boolean(),
        profileId: z.string(),
        relationName: z.string(),
        restrictedToOwner: z.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGiftcardprovidersGiftCardProviderIDGiftcardsSearch: t.procedure
    .input(
      z.object({
        giftCardProviderID: z.string().default('insert example here'),
        cart: CartSchema,
        client: ClientSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardID: t.procedure
    .input(
      z.object({
        giftCardProviderID: z.string().default('insert identifier here'),
        giftCardID: z.string().default('6'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactions: t.procedure
    .input(
      z.object({
        giftCardProviderID: z.string().default('insert identifier here'),
        giftCardID: z.string().default('6'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactions: t.procedure
    .input(
      z.object({
        giftCardProviderID: z.string().default('insert identifier here'),
        giftCardID: z.string().default('6'),
        description: z.string(),
        operation: z.string(),
        orderInfo: OrderInfoSchema,
        redemptionCode: z.string().nullable(),
        redemptionToken: z.string().nullable(),
        requestId: z.string(),
        value: z.number(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellations: t.procedure
    .input(
      z.object({
        giftCardProviderID: z.string().default('insert identifier here'),
        giftCardID: z.string().default('6'),
        tId: z.string().default('b47690'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdCancellations:
    t.procedure
      .input(
        z.object({
          giftCardProviderID: z.string().default('insert identifier here'),
          giftCardID: z.string().default('6'),
          tId: z.string().default('b47690'),
          requestId: z.string(),
          value: z.number(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlements: t.procedure
    .input(
      z.object({
        giftCardProviderID: z.string().default('insert identifier here'),
        giftCardID: z.string().default('6'),
        tId: z.string().default('b47690'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTIdSettlements: t.procedure
    .input(
      z.object({
        giftCardProviderID: z.string().default('insert identifier here'),
        giftCardID: z.string().default('6'),
        tId: z.string().default('b47690'),
        cart: Cart2Schema,
        client: ClientSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionID: t.procedure
    .input(
      z.object({
        giftCardProviderID: z.string().default('insert identifier here'),
        giftCardID: z.string().default('6'),
        transactionID: z.string().default('b47690'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGiftcardprovidersGiftCardProviderIDGiftcardsGiftCardIDTransactionsTransactionIDAuthorization:
    t.procedure
      .input(
        z.object({
          giftCardProviderID: z.string().default('insert identifier here'),
          giftCardID: z.string().default('6'),
          transactionID: z.string().default('b47690'),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getGiftcardprovidersGiftCardProviderId: t.procedure
    .input(z.object({ giftCardProviderId: z.string().default('insert identifier here') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
