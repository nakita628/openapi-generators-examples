import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RemoveTargetsRequestSchema, RemoveTargetsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsRemoveTargetsRouter = t.router({
  postXAmzTargetAWSEventsRemoveTargets: t.procedure
    .input(Schema.toStandardSchemaV1(RemoveTargetsRequestSchema))
    .output(Schema.toStandardSchemaV1(RemoveTargetsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
