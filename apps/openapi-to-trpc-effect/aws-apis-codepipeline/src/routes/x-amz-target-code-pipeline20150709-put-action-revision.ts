import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutActionRevisionInputSchema, PutActionRevisionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709PutActionRevisionRouter = t.router({
  postXAmzTargetCodePipeline20150709PutActionRevision: t.procedure
    .input(Schema.toStandardSchemaV1(PutActionRevisionInputSchema))
    .output(Schema.toStandardSchemaV1(PutActionRevisionOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
