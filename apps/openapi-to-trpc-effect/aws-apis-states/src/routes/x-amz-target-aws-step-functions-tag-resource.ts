import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TagResourceInputSchema, TagResourceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsTagResourceRouter = t.router({
  postXAmzTargetAWSStepFunctionsTagResource: t.procedure
    .input(Schema.toStandardSchemaV1(TagResourceInputSchema))
    .output(Schema.toStandardSchemaV1(TagResourceOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
