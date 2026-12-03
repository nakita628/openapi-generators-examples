import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListExecutionsResponseSchema, WorkflowIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceListExecutionsRouter = t.router({
  postXAmzTargetTransferServiceListExecutions: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        WorkflowId: z.intersection(
          WorkflowIdSchema,
          z.any().meta({ description: 'A unique identifier for the workflow.' }),
        ),
      }),
    )
    .output(ListExecutionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
