import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateExclusionsPreviewRequestSchema,
  CreateExclusionsPreviewResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceCreateExclusionsPreviewRouter = t.router({
  postXAmzTargetInspectorServiceCreateExclusionsPreview: t.procedure
    .input(CreateExclusionsPreviewRequestSchema)
    .output(CreateExclusionsPreviewResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
