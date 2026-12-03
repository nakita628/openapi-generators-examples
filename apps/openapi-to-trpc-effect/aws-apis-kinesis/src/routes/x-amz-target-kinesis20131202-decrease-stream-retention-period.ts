import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DecreaseStreamRetentionPeriodInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202DecreaseStreamRetentionPeriodRouter = t.router({
  postXAmzTargetKinesis20131202DecreaseStreamRetentionPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(DecreaseStreamRetentionPeriodInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
