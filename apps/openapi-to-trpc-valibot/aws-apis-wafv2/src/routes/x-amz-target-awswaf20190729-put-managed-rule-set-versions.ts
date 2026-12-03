import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutManagedRuleSetVersionsRequestSchema,
  PutManagedRuleSetVersionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729PutManagedRuleSetVersionsRouter = t.router({
  postXAmzTargetAWSWAF20190729PutManagedRuleSetVersions: t.procedure
    .input(PutManagedRuleSetVersionsRequestSchema)
    .output(PutManagedRuleSetVersionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
