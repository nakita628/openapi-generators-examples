import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetJobDetailsInputSchema, GetJobDetailsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709GetJobDetailsRouter = t.router({
  postXAmzTargetCodePipeline20150709GetJobDetails: t.procedure
    .input(Schema.toStandardSchemaV1(GetJobDetailsInputSchema))
    .output(Schema.toStandardSchemaV1(GetJobDetailsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
