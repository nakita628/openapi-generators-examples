import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RollbackApplicationRequestSchema, RollbackApplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesisAnalytics20180523RollbackApplicationRouter = t.router({
  postXAmzTargetKinesisAnalytics20180523RollbackApplication: t.procedure
    .input(Schema.toStandardSchemaV1(RollbackApplicationRequestSchema))
    .output(Schema.toStandardSchemaV1(RollbackApplicationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
