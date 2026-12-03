import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateSMBSecurityStrategyInputSchema,
  UpdateSMBSecurityStrategyOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630UpdateSMBSecurityStrategyRouter = t.router({
  postXAmzTargetStorageGateway20130630UpdateSMBSecurityStrategy: t.procedure
    .input(UpdateSMBSecurityStrategyInputSchema)
    .output(UpdateSMBSecurityStrategyOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
