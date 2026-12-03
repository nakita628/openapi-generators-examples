import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateMobileDeviceAccessRuleRequestSchema,
  CreateMobileDeviceAccessRuleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceCreateMobileDeviceAccessRuleRouter = t.router({
  postXAmzTargetWorkMailServiceCreateMobileDeviceAccessRule: t.procedure
    .input(Schema.toStandardSchemaV1(CreateMobileDeviceAccessRuleRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateMobileDeviceAccessRuleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
