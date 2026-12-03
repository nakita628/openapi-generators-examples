import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListWorkflowStepExecutionsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListWorkflowStepExecutionsRouter = t.router({
  postListWorkflowStepExecutions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          workflowExecutionId: Schema.String.check(
            Schema.isPattern(
              /^wf-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
            ),
          ).annotate({
            description:
              'The unique identifier that Image Builder assigned to keep track of runtime details when it ran the workflow.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListWorkflowStepExecutionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
