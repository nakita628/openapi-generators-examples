import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetActivityTaskInputSchema, GetActivityTaskOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsGetActivityTaskRouter = t.router({
  postXAmzTargetAWSStepFunctionsGetActivityTask: t.procedure
    .input(Schema.toStandardSchemaV1(GetActivityTaskInputSchema))
    .output(Schema.toStandardSchemaV1(GetActivityTaskOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
