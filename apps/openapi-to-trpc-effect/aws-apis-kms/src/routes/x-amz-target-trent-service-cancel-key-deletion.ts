import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CancelKeyDeletionRequestSchema, CancelKeyDeletionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceCancelKeyDeletionRouter = t.router({
  postXAmzTargetTrentServiceCancelKeyDeletion: t.procedure
    .input(Schema.toStandardSchemaV1(CancelKeyDeletionRequestSchema))
    .output(Schema.toStandardSchemaV1(CancelKeyDeletionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
