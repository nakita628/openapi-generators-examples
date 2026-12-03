import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteAccessControlRuleRequestSchema,
  DeleteAccessControlRuleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceDeleteAccessControlRuleRouter = t.router({
  postXAmzTargetWorkMailServiceDeleteAccessControlRule: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteAccessControlRuleRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteAccessControlRuleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
