import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListWorkflowStepExecutionsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListWorkflowStepExecutionsRouter = t.router({
  postListWorkflowStepExecutions: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        workflowExecutionId: z
          .string()
          .regex(/^wf-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
          .meta({
            description:
              'The unique identifier that Image Builder assigned to keep track of runtime details when it ran the workflow.',
          }),
      }),
    )
    .output(ListWorkflowStepExecutionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
