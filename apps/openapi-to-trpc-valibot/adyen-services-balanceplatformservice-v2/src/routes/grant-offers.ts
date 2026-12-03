import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GrantOfferSchema, GrantOffersSchema } from '../components'

const t = initTRPC.create()

export const grantOffersRouter = t.router({
  getGrantOffers: t.procedure
    .input(v.object({ accountHolderId: v.string() }))
    .output(GrantOffersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGrantOffersGrantOfferId: t.procedure
    .input(v.object({ grantOfferId: v.string() }))
    .output(GrantOfferSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
