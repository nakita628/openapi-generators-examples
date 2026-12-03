import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartDeviceSyncRequestSchema, StartDeviceSyncResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessStartDeviceSyncRouter = t.router({
  postXAmzTargetAlexaForBusinessStartDeviceSync: t.procedure
    .input(Schema.toStandardSchemaV1(StartDeviceSyncRequestSchema))
    .output(Schema.toStandardSchemaV1(StartDeviceSyncResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
