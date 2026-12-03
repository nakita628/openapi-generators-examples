import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateActivityInputSchema, CreateActivityOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsCreateActivityRouter = t.router({
  postXAmzTargetAWSStepFunctionsCreateActivity: t.procedure
    .input(Schema.toStandardSchemaV1(CreateActivityInputSchema))
    .output(Schema.toStandardSchemaV1(CreateActivityOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
