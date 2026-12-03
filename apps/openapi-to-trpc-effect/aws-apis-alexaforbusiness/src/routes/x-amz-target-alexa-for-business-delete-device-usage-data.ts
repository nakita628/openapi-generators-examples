import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteDeviceUsageDataRequestSchema,
  DeleteDeviceUsageDataResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessDeleteDeviceUsageDataRouter = t.router({
  postXAmzTargetAlexaForBusinessDeleteDeviceUsageData: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteDeviceUsageDataRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteDeviceUsageDataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
