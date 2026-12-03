import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutTargetsRequestSchema, PutTargetsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsPutTargetsRouter = t.router({
  postXAmzTargetAWSEventsPutTargets: t.procedure
    .input(Schema.toStandardSchemaV1(PutTargetsRequestSchema))
    .output(Schema.toStandardSchemaV1(PutTargetsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
