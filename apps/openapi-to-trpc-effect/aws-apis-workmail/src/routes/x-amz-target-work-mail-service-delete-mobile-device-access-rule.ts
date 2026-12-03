import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteMobileDeviceAccessRuleRequestSchema,
  DeleteMobileDeviceAccessRuleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceDeleteMobileDeviceAccessRuleRouter = t.router({
  postXAmzTargetWorkMailServiceDeleteMobileDeviceAccessRule: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteMobileDeviceAccessRuleRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteMobileDeviceAccessRuleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
