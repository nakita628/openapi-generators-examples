import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FormatQueryOutputBodySchema } from '../components'

const t = initTRPC.create()

export const formatQueryRouter = t.router({
  getFormatQuery: t.procedure
    .input(v.object({ query: v.string() }))
    .output(FormatQueryOutputBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFormatQuery: t.procedure.output(FormatQueryOutputBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
