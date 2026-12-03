import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RevokeIpRulesRequestSchema, RevokeIpRulesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceRevokeIpRulesRouter = t.router({
  postXAmzTargetWorkspacesServiceRevokeIpRules: t.procedure
    .input(Schema.toStandardSchemaV1(RevokeIpRulesRequestSchema))
    .output(Schema.toStandardSchemaV1(RevokeIpRulesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
