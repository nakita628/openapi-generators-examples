import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PortfolioMembershipCompactSchema } from '../components'

const t = initTRPC.create()

export const portfolioMembershipsRouter = t.router({
  getPortfolioMemberships: t.procedure
    .input(
      v.partial(
        v.object({
          portfolio: v.string(),
          workspace: v.string(),
          user: v.string(),
          opt_pretty: v.boolean(),
          opt_fields: v.array(v.string()),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.string(),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(PortfolioMembershipCompactSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortfolioMembershipsPortfolioMembershipGid: t.procedure
    .input(
      v.object({
        portfolio_membership_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
      }),
    )
    .output(v.partial(v.object({ data: PortfolioMembershipCompactSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
