import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, TransitGatewayRouteTableAnnouncementIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeTransitGatewayRouteTableAnnouncementsRouter = t.router({
  getActionDescribeTransitGatewayRouteTableAnnouncements: t.procedure
    .input(
      v.object({
        TransitGatewayRouteTableAnnouncementIds: v.optional(
          v.array(v.intersect([TransitGatewayRouteTableAnnouncementIdSchema, v.any()])),
        ),
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(1000))),
        NextToken: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DescribeTransitGatewayRouteTableAnnouncements'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeTransitGatewayRouteTableAnnouncements: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeTransitGatewayRouteTableAnnouncements'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
