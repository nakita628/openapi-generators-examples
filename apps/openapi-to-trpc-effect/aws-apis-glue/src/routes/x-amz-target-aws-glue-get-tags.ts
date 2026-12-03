import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetTagsRequestSchema, GetTagsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetTagsRouter = t.router({
  postXAmzTargetAWSGlueGetTags: t.procedure
    .input(Schema.toStandardSchemaV1(GetTagsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetTagsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
