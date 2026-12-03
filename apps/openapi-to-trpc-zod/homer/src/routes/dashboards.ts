import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DashboardElementSchema,
  DashboardListResponseSchema,
  DashboardResponseSchema,
  IdResponseSchema,
} from '../components'

const t = initTRPC.create()

export const dashboardsRouter = t.router({
  getDashboards: t.procedure
    .input(
      z.object({
        'page[limit]': z.int().min(1).max(1000).exactOptional(),
        'page[cursor]': z.string().exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(DashboardListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDashboards: t.procedure
    .input(DashboardElementSchema)
    .output(IdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDashboardsDashboardId: t.procedure
    .input(z.object({ dashboardId: z.string() }))
    .output(DashboardResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDashboardsDashboardId: t.procedure
    .input(
      z.object({
        dashboardId: z.string(),
        cssclass: z.string().exactOptional(),
        href: z.string().exactOptional(),
        id: z.string().exactOptional(),
        owner: z.string().exactOptional(),
        name: z.string().exactOptional(),
        param: z.string().exactOptional(),
        shared: z.boolean().exactOptional(),
        type: z.int().exactOptional(),
        weight: z.number().exactOptional(),
      }),
    )
    .output(IdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDashboardsDashboardId: t.procedure
    .input(z.object({ dashboardId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
