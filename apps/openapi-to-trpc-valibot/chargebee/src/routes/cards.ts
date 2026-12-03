import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CardSchema } from '../components'

const t = initTRPC.create()

export const cardsRouter = t.router({
  getCardsCustomerId: t.procedure
    .input(v.object({ 'customer-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          card: v.pipe(CardSchema, v.description('Resource object representing card\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
