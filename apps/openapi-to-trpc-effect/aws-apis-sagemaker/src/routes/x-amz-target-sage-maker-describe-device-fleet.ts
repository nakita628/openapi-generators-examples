import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeDeviceFleetRequestSchema, DescribeDeviceFleetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeDeviceFleetRouter = t.router({
  postXAmzTargetSageMakerDescribeDeviceFleet: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeDeviceFleetRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeDeviceFleetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
