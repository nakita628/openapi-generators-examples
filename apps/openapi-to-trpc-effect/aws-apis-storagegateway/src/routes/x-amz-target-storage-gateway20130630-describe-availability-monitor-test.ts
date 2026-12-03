import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeAvailabilityMonitorTestInputSchema,
  DescribeAvailabilityMonitorTestOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DescribeAvailabilityMonitorTestRouter = t.router({
  postXAmzTargetStorageGateway20130630DescribeAvailabilityMonitorTest: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeAvailabilityMonitorTestInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeAvailabilityMonitorTestOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
