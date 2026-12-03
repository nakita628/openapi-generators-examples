import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeMaintenanceStartTimeInputSchema,
  DescribeMaintenanceStartTimeOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DescribeMaintenanceStartTimeRouter = t.router({
  postXAmzTargetStorageGateway20130630DescribeMaintenanceStartTime: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeMaintenanceStartTimeInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeMaintenanceStartTimeOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
