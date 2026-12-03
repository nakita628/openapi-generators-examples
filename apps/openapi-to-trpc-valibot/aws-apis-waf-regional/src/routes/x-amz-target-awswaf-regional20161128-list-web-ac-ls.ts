import { initTRPC, TRPCError } from '@trpc/server'
import { ListWebACLsRequestSchema, ListWebACLsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128ListWebACLsRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128ListWebACLs: t.procedure
    .input(ListWebACLsRequestSchema)
    .output(ListWebACLsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
