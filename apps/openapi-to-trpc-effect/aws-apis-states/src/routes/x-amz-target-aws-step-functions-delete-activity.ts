import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteActivityInputSchema, DeleteActivityOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsDeleteActivityRouter = t.router({
  postXAmzTargetAWSStepFunctionsDeleteActivity: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteActivityInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteActivityOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
