import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AuthorizeIpRulesRequestSchema, AuthorizeIpRulesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceAuthorizeIpRulesRouter = t.router({
  postXAmzTargetWorkspacesServiceAuthorizeIpRules: t.procedure
    .input(Schema.toStandardSchemaV1(AuthorizeIpRulesRequestSchema))
    .output(Schema.toStandardSchemaV1(AuthorizeIpRulesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
