import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PutAccessControlRuleRequestSchema,
  PutAccessControlRuleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServicePutAccessControlRuleRouter = t.router({
  postXAmzTargetWorkMailServicePutAccessControlRule: t.procedure
    .input(Schema.toStandardSchemaV1(PutAccessControlRuleRequestSchema))
    .output(Schema.toStandardSchemaV1(PutAccessControlRuleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
