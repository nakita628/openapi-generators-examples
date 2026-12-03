import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CardResumeSchema, CardSchema } from '../components'

const t = initTRPC.create()

export const cardsRouter = t.router({
  getCards: t.procedure.output(v.array(CardResumeSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCardsCardId: t.procedure
    .input(v.object({ cardId: v.string() }))
    .output(CardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
