import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetSamplingRulesResultSchema } from '../components'

const t = initTRPC.create()

export const GetSamplingRulesRouter = t.router({
  postGetSamplingRules: t.procedure
    .input(z.object({ NextToken: z.string().exactOptional() }))
    .output(GetSamplingRulesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
