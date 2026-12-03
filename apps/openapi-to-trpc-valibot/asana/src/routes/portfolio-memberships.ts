import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeprecatedPortfolioMembershipCompactSchema, NextPageSchema } from '../components'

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
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          offset: v.string(),
          opt_fields: v.array(
            v.picklist([
              'access_level',
              'offset',
              'path',
              'portfolio',
              'portfolio.name',
              'portfolio.resource_subtype',
              'uri',
              'user',
              'user.name',
            ]),
          ),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(DeprecatedPortfolioMembershipCompactSchema),
          next_page: NextPageSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortfolioMembershipsPortfolioMembershipGid: t.procedure
    .input(
      v.object({
        portfolio_membership_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
              'access_level',
              'portfolio',
              'portfolio.name',
              'portfolio.resource_subtype',
              'user',
              'user.name',
            ]),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: DeprecatedPortfolioMembershipCompactSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
