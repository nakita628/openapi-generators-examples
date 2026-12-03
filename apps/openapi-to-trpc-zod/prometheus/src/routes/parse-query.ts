import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ParseQueryOutputBodySchema } from '../components'

const t = initTRPC.create()

export const parseQueryRouter = t.router({
  getParseQuery: t.procedure
    .input(z.object({ query: z.string() }))
    .output(ParseQueryOutputBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postParseQuery: t.procedure.output(ParseQueryOutputBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
