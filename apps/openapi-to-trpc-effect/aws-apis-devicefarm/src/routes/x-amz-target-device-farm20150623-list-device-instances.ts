import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListDeviceInstancesRequestSchema, ListDeviceInstancesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListDeviceInstancesRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListDeviceInstances: t.procedure
    .input(Schema.toStandardSchemaV1(ListDeviceInstancesRequestSchema))
    .output(Schema.toStandardSchemaV1(ListDeviceInstancesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
