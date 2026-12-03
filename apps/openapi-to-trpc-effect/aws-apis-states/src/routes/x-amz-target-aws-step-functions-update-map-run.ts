import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateMapRunInputSchema, UpdateMapRunOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsUpdateMapRunRouter = t.router({
  postXAmzTargetAWSStepFunctionsUpdateMapRun: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateMapRunInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateMapRunOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
