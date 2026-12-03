import { initTRPC, TRPCError } from '@trpc/server'
import { ListWebACLsRequestSchema, ListWebACLsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824ListWebACLsRouter = t.router({
  postXAmzTargetAWSWAF20150824ListWebACLs: t.procedure
    .input(ListWebACLsRequestSchema)
    .output(ListWebACLsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
