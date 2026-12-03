import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AcknowledgeJobInputSchema, AcknowledgeJobOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709AcknowledgeJobRouter = t.router({
  postXAmzTargetCodePipeline20150709AcknowledgeJob: t.procedure
    .input(Schema.toStandardSchemaV1(AcknowledgeJobInputSchema))
    .output(Schema.toStandardSchemaV1(AcknowledgeJobOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
