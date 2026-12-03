import { initTRPC, TRPCError } from '@trpc/server'
import { GetTerminalDetailsRequestSchema, GetTerminalDetailsResponseSchema } from '../components'

const t = initTRPC.create()

export const getTerminalDetailsRouter = t.router({
  postGetTerminalDetails: t.procedure
    .input(GetTerminalDetailsRequestSchema)
    .output(GetTerminalDetailsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
