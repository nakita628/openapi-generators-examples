import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListWorkflowsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceListWorkflowsRouter = t.router({
  postXAmzTargetTransferServiceListWorkflows: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListWorkflowsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
