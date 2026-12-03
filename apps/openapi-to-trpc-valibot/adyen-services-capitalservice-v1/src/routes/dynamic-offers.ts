import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AmountSchema,
  CalculatedGrantOfferSchema,
  FinancingTypeSchema,
  GetDynamicOffersResponseSchema,
  GrantOfferSchema,
} from '../components'

const t = initTRPC.create()

export const dynamicOffersRouter = t.router({
  getDynamicOffers: t.procedure
    .input(
      v.object({
        accountHolderId: v.pipe(v.string(), v.minCodePoints(1)),
        financingType: v.optional(FinancingTypeSchema),
      }),
    )
    .output(GetDynamicOffersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDynamicOffersIdCalculate: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.minCodePoints(1)),
        amount: v.pipe(
          AmountSchema,
          v.description(
            'The financing amount that the user selected from a dynamic offer. Adyen uses this amount to calculate a preliminary offer.',
          ),
        ),
      }),
    )
    .output(CalculatedGrantOfferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDynamicOffersIdGrantOffer: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.minCodePoints(1)),
        amount: v.pipe(
          AmountSchema,
          v.description(
            'The financing amount that the user selected from the dynamic offer. Adyen uses this amount to create a static offer.',
          ),
        ),
      }),
    )
    .output(GrantOfferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
