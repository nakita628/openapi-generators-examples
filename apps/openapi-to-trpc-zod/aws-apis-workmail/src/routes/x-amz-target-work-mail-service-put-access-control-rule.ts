import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutAccessControlRuleRequestSchema,
  PutAccessControlRuleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServicePutAccessControlRuleRouter = t.router({
  postXAmzTargetWorkMailServicePutAccessControlRule: t.procedure
    .input(PutAccessControlRuleRequestSchema)
    .output(PutAccessControlRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
