import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GrantOfferSchema, GrantOffersSchema } from '../components'

const t = initTRPC.create()

export const grantOffersRouter = t.router({
  getGrantOffers: t.procedure
    .input(v.object({ accountHolderId: v.pipe(v.string(), v.minCodePoints(1)) }))
    .output(GrantOffersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGrantOffersId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(GrantOfferSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
