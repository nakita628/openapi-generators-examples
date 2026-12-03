import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          'page[limit]': v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          'page[cursor]': v.string(),
          sort: v.string(),
        }),
      ),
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
    .input(v.object({ dashboardId: v.string() }))
    .output(DashboardResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDashboardsDashboardId: t.procedure
    .input(
      v.object({
        dashboardId: v.string(),
        cssclass: v.optional(v.string()),
        href: v.optional(v.string()),
        id: v.optional(v.string()),
        owner: v.optional(v.string()),
        name: v.optional(v.string()),
        param: v.optional(v.string()),
        shared: v.optional(v.boolean()),
        type: v.optional(v.pipe(v.number(), v.integer())),
        weight: v.optional(v.number()),
      }),
    )
    .output(IdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDashboardsDashboardId: t.procedure
    .input(v.object({ dashboardId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
