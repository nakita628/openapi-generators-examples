import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetWorkflowExecutionResponseSchema } from '../components'

const t = initTRPC.create()

export const GetWorkflowExecutionWorkflowExecutionIdRouter = t.router({
  getGetWorkflowExecutionWorkflowExecutionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflowExecutionId: Schema.String.check(
            Schema.isPattern(
              /^wf-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetWorkflowExecutionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
