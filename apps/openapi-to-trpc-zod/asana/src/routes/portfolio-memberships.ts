import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeprecatedPortfolioMembershipCompactSchema, NextPageSchema } from '../components'

const t = initTRPC.create()

export const portfolioMembershipsRouter = t.router({
  getPortfolioMemberships: t.procedure
    .input(
      z.object({
        portfolio: z.string().exactOptional(),
        workspace: z.string().exactOptional(),
        user: z.string().exactOptional(),
        opt_pretty: z.boolean().exactOptional(),
        limit: z.int().min(1).max(100).exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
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
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(DeprecatedPortfolioMembershipCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortfolioMembershipsPortfolioMembershipGid: t.procedure
    .input(
      z.object({
        portfolio_membership_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
              'access_level',
              'portfolio',
              'portfolio.name',
              'portfolio.resource_subtype',
              'user',
              'user.name',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: DeprecatedPortfolioMembershipCompactSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
