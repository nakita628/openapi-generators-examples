import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ResetJobBookmarkRequestSchema, ResetJobBookmarkResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueResetJobBookmarkRouter = t.router({
  postXAmzTargetAWSGlueResetJobBookmark: t.procedure
    .input(Schema.toStandardSchemaV1(ResetJobBookmarkRequestSchema))
    .output(Schema.toStandardSchemaV1(ResetJobBookmarkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
