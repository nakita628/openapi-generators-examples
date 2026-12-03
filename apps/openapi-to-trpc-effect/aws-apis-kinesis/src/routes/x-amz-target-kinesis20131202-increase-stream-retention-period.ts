import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { IncreaseStreamRetentionPeriodInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202IncreaseStreamRetentionPeriodRouter = t.router({
  postXAmzTargetKinesis20131202IncreaseStreamRetentionPeriod: t.procedure
    .input(Schema.toStandardSchemaV1(IncreaseStreamRetentionPeriodInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
