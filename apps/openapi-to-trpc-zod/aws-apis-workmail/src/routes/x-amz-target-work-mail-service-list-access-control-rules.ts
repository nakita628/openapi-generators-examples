import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListAccessControlRulesRequestSchema,
  ListAccessControlRulesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceListAccessControlRulesRouter = t.router({
  postXAmzTargetWorkMailServiceListAccessControlRules: t.procedure
    .input(ListAccessControlRulesRequestSchema)
    .output(ListAccessControlRulesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
