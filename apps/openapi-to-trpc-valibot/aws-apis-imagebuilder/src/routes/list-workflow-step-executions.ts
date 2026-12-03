import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListWorkflowStepExecutionsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListWorkflowStepExecutionsRouter = t.router({
  postListWorkflowStepExecutions: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        workflowExecutionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^wf-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
            ),
          ),
          v.description(
            'The unique identifier that Image Builder assigned to keep track of runtime details when it ran the workflow.',
          ),
        ),
      }),
    )
    .output(ListWorkflowStepExecutionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
