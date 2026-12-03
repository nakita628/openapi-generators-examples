import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionExportTransitGatewayRoutesRouter = t.router({
  getActionExportTransitGatewayRoutes: t.procedure
    .input(
      z.object({
        TransitGatewayRouteTableId: z.string(),
        Filter: z.array(z.intersection(FilterSchema, z.any())).exactOptional(),
        S3Bucket: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('ExportTransitGatewayRoutes'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionExportTransitGatewayRoutes: t.procedure
    .input(
      z.object({
        Action: z.literal('ExportTransitGatewayRoutes'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
