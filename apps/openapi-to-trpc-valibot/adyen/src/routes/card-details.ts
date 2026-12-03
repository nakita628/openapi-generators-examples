import { initTRPC, TRPCError } from '@trpc/server'
import { CardDetailsRequestSchema, CardDetailsResponseSchema } from '../components'

const t = initTRPC.create()

export const cardDetailsRouter = t.router({
  postCardDetails: t.procedure
    .input(CardDetailsRequestSchema)
    .output(CardDetailsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
