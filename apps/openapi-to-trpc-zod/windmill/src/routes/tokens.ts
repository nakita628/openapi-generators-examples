import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ScopeDomainSchema,
  TokenAdminRelianceSchema,
  TokenIntrospectionSchema,
} from '../components'

const t = initTRPC.create()

export const tokensRouter = t.router({
  getTokensListScopes: t.procedure.output(z.array(ScopeDomainSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTokensIntrospect: t.procedure
    .input(
      z.object({
        workspace: z.string().exactOptional(),
        path: z.string().exactOptional(),
        method: z.string().exactOptional(),
      }),
    )
    .output(TokenIntrospectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTokensAdminReliance: t.procedure
    .input(
      z.object({
        workspace_ids: z.array(z.string()).exactOptional(),
        scopes: z.array(z.string()).exactOptional(),
        read_only: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(TokenAdminRelianceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
