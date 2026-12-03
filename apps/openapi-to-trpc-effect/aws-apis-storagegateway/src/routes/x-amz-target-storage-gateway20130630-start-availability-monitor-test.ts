import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartAvailabilityMonitorTestInputSchema,
  StartAvailabilityMonitorTestOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630StartAvailabilityMonitorTestRouter = t.router({
  postXAmzTargetStorageGateway20130630StartAvailabilityMonitorTest: t.procedure
    .input(Schema.toStandardSchemaV1(StartAvailabilityMonitorTestInputSchema))
    .output(Schema.toStandardSchemaV1(StartAvailabilityMonitorTestOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
