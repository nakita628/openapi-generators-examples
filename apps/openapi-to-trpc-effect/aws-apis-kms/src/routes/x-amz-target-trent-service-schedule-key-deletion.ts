import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ScheduleKeyDeletionRequestSchema, ScheduleKeyDeletionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceScheduleKeyDeletionRouter = t.router({
  postXAmzTargetTrentServiceScheduleKeyDeletion: t.procedure
    .input(Schema.toStandardSchemaV1(ScheduleKeyDeletionRequestSchema))
    .output(Schema.toStandardSchemaV1(ScheduleKeyDeletionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
