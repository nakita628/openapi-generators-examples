import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GrantOfferSchema, GrantOffersSchema } from '../components'

const t = initTRPC.create()

export const grantOffersRouter = t.router({
  getGrantOffers: t.procedure
    .input(z.object({ accountHolderId: z.string() }))
    .output(GrantOffersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGrantOffersGrantOfferId: t.procedure
    .input(z.object({ grantOfferId: z.string() }))
    .output(GrantOfferSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
