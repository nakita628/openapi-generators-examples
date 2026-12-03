import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetWorkflowStepExecutionResponseSchema } from '../components'

const t = initTRPC.create()

export const GetWorkflowStepExecutionStepExecutionIdRouter = t.router({
  getGetWorkflowStepExecutionStepExecutionId: t.procedure
    .input(
      v.object({
        stepExecutionId: v.pipe(
          v.string(),
          v.regex(
            /^step-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
          ),
        ),
      }),
    )
    .output(GetWorkflowStepExecutionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
