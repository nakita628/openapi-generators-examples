import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AftermarketListingActionSchema, AftermarketListingExpiryCreateSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  deleteV1AftermarketListings: t.procedure
    .input(v.object({ domains: v.array(v.string()) }))
    .output(AftermarketListingActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AftermarketListingsExpiry: t.procedure
    .input(v.array(AftermarketListingExpiryCreateSchema))
    .output(AftermarketListingActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
