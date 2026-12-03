import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateExclusionsPreviewRequestSchema,
  CreateExclusionsPreviewResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceCreateExclusionsPreviewRouter = t.router({
  postXAmzTargetInspectorServiceCreateExclusionsPreview: t.procedure
    .input(Schema.toStandardSchemaV1(CreateExclusionsPreviewRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateExclusionsPreviewResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
