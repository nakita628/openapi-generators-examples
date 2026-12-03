import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListAccessControlRulesRequestSchema,
  ListAccessControlRulesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceListAccessControlRulesRouter = t.router({
  postXAmzTargetWorkMailServiceListAccessControlRules: t.procedure
    .input(Schema.toStandardSchemaV1(ListAccessControlRulesRequestSchema))
    .output(Schema.toStandardSchemaV1(ListAccessControlRulesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
