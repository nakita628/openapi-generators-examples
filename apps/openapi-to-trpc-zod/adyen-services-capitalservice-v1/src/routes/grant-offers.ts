import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GrantOfferSchema, GrantOffersSchema } from '../components'

const t = initTRPC.create()

export const grantOffersRouter = t.router({
  getGrantOffers: t.procedure
    .input(z.object({ accountHolderId: z.string().min(1) }))
    .output(GrantOffersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGrantOffersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(GrantOfferSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
