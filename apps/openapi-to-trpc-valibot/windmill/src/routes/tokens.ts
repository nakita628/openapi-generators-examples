import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ScopeDomainSchema,
  TokenAdminRelianceSchema,
  TokenIntrospectionSchema,
} from '../components'

const t = initTRPC.create()

export const tokensRouter = t.router({
  getTokensListScopes: t.procedure.output(v.array(ScopeDomainSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTokensIntrospect: t.procedure
    .input(v.partial(v.object({ workspace: v.string(), path: v.string(), method: v.string() })))
    .output(TokenIntrospectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTokensAdminReliance: t.procedure
    .input(
      v.partial(
        v.object({
          workspace_ids: v.array(v.string()),
          scopes: v.array(v.string()),
          read_only: v.boolean(),
        }),
      ),
    )
    .output(v.array(TokenAdminRelianceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
