import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetJobBookmarkRequestSchema, GetJobBookmarkResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetJobBookmarkRouter = t.router({
  postXAmzTargetAWSGlueGetJobBookmark: t.procedure
    .input(Schema.toStandardSchemaV1(GetJobBookmarkRequestSchema))
    .output(Schema.toStandardSchemaV1(GetJobBookmarkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
