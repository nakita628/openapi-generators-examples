import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListWorkflowsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceListWorkflowsRouter = t.router({
  postXAmzTargetTransferServiceListWorkflows: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListWorkflowsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
