import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateMobileDeviceAccessRuleRequestSchema,
  UpdateMobileDeviceAccessRuleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceUpdateMobileDeviceAccessRuleRouter = t.router({
  postXAmzTargetWorkMailServiceUpdateMobileDeviceAccessRule: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateMobileDeviceAccessRuleRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateMobileDeviceAccessRuleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
