import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeDeviceRequestSchema, DescribeDeviceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeDeviceRouter = t.router({
  postXAmzTargetSageMakerDescribeDevice: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeDeviceRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeDeviceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
