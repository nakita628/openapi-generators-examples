import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AftermarketListingActionSchema, AftermarketListingExpiryCreateSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  deleteV1AftermarketListings: t.procedure
    .input(z.object({ domains: z.array(z.string()) }))
    .output(AftermarketListingActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AftermarketListingsExpiry: t.procedure
    .input(z.array(AftermarketListingExpiryCreateSchema))
    .output(AftermarketListingActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
