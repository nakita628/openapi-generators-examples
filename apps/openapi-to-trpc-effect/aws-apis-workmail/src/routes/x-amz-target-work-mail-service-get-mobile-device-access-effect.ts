import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetMobileDeviceAccessEffectRequestSchema,
  GetMobileDeviceAccessEffectResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceGetMobileDeviceAccessEffectRouter = t.router({
  postXAmzTargetWorkMailServiceGetMobileDeviceAccessEffect: t.procedure
    .input(Schema.toStandardSchemaV1(GetMobileDeviceAccessEffectRequestSchema))
    .output(Schema.toStandardSchemaV1(GetMobileDeviceAccessEffectResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
