import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionExportTransitGatewayRoutesRouter = t.router({
  getActionExportTransitGatewayRoutes: t.procedure
    .input(
      v.object({
        TransitGatewayRouteTableId: v.string(),
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        S3Bucket: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('ExportTransitGatewayRoutes'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionExportTransitGatewayRoutes: t.procedure
    .input(
      v.object({
        Action: v.literal('ExportTransitGatewayRoutes'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
