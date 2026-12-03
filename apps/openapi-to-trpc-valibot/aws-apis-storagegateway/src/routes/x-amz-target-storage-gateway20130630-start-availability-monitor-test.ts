import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartAvailabilityMonitorTestInputSchema,
  StartAvailabilityMonitorTestOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630StartAvailabilityMonitorTestRouter = t.router({
  postXAmzTargetStorageGateway20130630StartAvailabilityMonitorTest: t.procedure
    .input(StartAvailabilityMonitorTestInputSchema)
    .output(StartAvailabilityMonitorTestOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
