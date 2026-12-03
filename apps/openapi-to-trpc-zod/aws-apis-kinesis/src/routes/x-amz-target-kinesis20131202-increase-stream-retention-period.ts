import { initTRPC, TRPCError } from '@trpc/server'
import { IncreaseStreamRetentionPeriodInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetKinesis20131202IncreaseStreamRetentionPeriodRouter = t.router({
  postXAmzTargetKinesis20131202IncreaseStreamRetentionPeriod: t.procedure
    .input(IncreaseStreamRetentionPeriodInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
