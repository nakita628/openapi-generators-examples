import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListMobileDeviceAccessRulesRequestSchema,
  ListMobileDeviceAccessRulesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceListMobileDeviceAccessRulesRouter = t.router({
  postXAmzTargetWorkMailServiceListMobileDeviceAccessRules: t.procedure
    .input(Schema.toStandardSchemaV1(ListMobileDeviceAccessRulesRequestSchema))
    .output(Schema.toStandardSchemaV1(ListMobileDeviceAccessRulesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
