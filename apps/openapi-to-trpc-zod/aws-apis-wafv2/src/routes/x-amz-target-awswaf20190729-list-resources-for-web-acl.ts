import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListResourcesForWebACLRequestSchema,
  ListResourcesForWebACLResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729ListResourcesForWebACLRouter = t.router({
  postXAmzTargetAWSWAF20190729ListResourcesForWebACL: t.procedure
    .input(ListResourcesForWebACLRequestSchema)
    .output(ListResourcesForWebACLResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
