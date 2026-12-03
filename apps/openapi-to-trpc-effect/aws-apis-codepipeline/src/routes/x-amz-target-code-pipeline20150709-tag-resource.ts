import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TagResourceInputSchema, TagResourceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709TagResourceRouter = t.router({
  postXAmzTargetCodePipeline20150709TagResource: t.procedure
    .input(Schema.toStandardSchemaV1(TagResourceInputSchema))
    .output(Schema.toStandardSchemaV1(TagResourceOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
