import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        accountHolderId: z.string().min(1),
        financingType: FinancingTypeSchema.exactOptional(),
      }),
    )
    .output(GetDynamicOffersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDynamicOffersIdCalculate: t.procedure
    .input(
      z.object({
        id: z.string().min(1),
        amount: AmountSchema.meta({
          description:
            'The financing amount that the user selected from a dynamic offer. Adyen uses this amount to calculate a preliminary offer.',
        }),
      }),
    )
    .output(CalculatedGrantOfferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDynamicOffersIdGrantOffer: t.procedure
    .input(
      z.object({
        id: z.string().min(1),
        amount: AmountSchema.meta({
          description:
            'The financing amount that the user selected from the dynamic offer. Adyen uses this amount to create a static offer.',
        }),
      }),
    )
    .output(GrantOfferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
