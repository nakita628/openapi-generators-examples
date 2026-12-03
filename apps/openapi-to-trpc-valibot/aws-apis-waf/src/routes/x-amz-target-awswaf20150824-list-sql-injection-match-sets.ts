import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListSqlInjectionMatchSetsRequestSchema,
  ListSqlInjectionMatchSetsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824ListSqlInjectionMatchSetsRouter = t.router({
  postXAmzTargetAWSWAF20150824ListSqlInjectionMatchSets: t.procedure
    .input(ListSqlInjectionMatchSetsRequestSchema)
    .output(ListSqlInjectionMatchSetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
