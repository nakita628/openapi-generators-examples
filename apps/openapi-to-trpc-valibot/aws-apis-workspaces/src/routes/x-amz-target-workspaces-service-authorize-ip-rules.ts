import { initTRPC, TRPCError } from '@trpc/server'
import { AuthorizeIpRulesRequestSchema, AuthorizeIpRulesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceAuthorizeIpRulesRouter = t.router({
  postXAmzTargetWorkspacesServiceAuthorizeIpRules: t.procedure
    .input(AuthorizeIpRulesRequestSchema)
    .output(AuthorizeIpRulesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
