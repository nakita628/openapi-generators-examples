import { initTRPC, TRPCError } from '@trpc/server'
import { ListWebACLsRequestSchema, ListWebACLsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729ListWebACLsRouter = t.router({
  postXAmzTargetAWSWAF20190729ListWebACLs: t.procedure
    .input(ListWebACLsRequestSchema)
    .output(ListWebACLsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
