import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FormatQueryOutputBodySchema } from '../components'

const t = initTRPC.create()

export const formatQueryRouter = t.router({
  getFormatQuery: t.procedure
    .input(z.object({ query: z.string() }))
    .output(FormatQueryOutputBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFormatQuery: t.procedure.output(FormatQueryOutputBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
