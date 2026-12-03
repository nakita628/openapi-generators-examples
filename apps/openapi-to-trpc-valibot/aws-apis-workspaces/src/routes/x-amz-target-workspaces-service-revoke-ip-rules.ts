import { initTRPC, TRPCError } from '@trpc/server'
import { RevokeIpRulesRequestSchema, RevokeIpRulesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceRevokeIpRulesRouter = t.router({
  postXAmzTargetWorkspacesServiceRevokeIpRules: t.procedure
    .input(RevokeIpRulesRequestSchema)
    .output(RevokeIpRulesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
