import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetSamplingRulesResultSchema } from '../components'

const t = initTRPC.create()

export const GetSamplingRulesRouter = t.router({
  postGetSamplingRules: t.procedure
    .input(v.partial(v.object({ NextToken: v.string() })))
    .output(GetSamplingRulesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
