import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CardResumeSchema, CardSchema } from '../components'

const t = initTRPC.create()

export const cardsRouter = t.router({
  getCards: t.procedure.output(z.array(CardResumeSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCardsCardId: t.procedure
    .input(z.object({ cardId: z.string() }))
    .output(CardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
