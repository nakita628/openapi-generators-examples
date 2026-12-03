import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetWorkflowStepExecutionResponseSchema } from '../components'

const t = initTRPC.create()

export const GetWorkflowStepExecutionStepExecutionIdRouter = t.router({
  getGetWorkflowStepExecutionStepExecutionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stepExecutionId: Schema.String.check(
            Schema.isPattern(
              /^step-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetWorkflowStepExecutionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
