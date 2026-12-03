import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CardSchema } from '../components'

const t = initTRPC.create()

export const cardsRouter = t.router({
  getCardsCustomerId: t.procedure
    .input(z.object({ 'customer-id': z.string() }))
    .output(
      z
        .object({ card: CardSchema.meta({ description: 'Resource object representing card\n' }) })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
