import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CursorPaginationSchema,
  ImpactSchema,
  LiveListResponseSchema,
  StatusDashboardSchema,
} from '../components'

const t = initTRPC.create()

export const statusDashboardsRouter = t.router({
  getStatusDashboards: t.procedure
    .output(
      v.intersect([
        CursorPaginationSchema,
        v.partial(v.object({ status_dashboards: v.array(StatusDashboardSchema) })),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusDashboardsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ status_dashboard: StatusDashboardSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusDashboardsIdServiceImpacts: t.procedure
    .input(
      v.object({
        id: v.string(),
        'additional_fields[]': v.optional(
          v.picklist(['services.highest_impacting_priority', 'total_impacted_count']),
        ),
      }),
    )
    .output(
      v.intersect([
        LiveListResponseSchema,
        v.partial(v.object({ services: v.array(ImpactSchema) })),
        v.partial(
          v.object({
            additional_fields: v.partial(
              v.object({ total_impacted_count: v.pipe(v.number(), v.integer()) }),
            ),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusDashboardsUrlSlugsUrlSlug: t.procedure
    .input(v.object({ url_slug: v.string() }))
    .output(v.partial(v.object({ status_dashboard: StatusDashboardSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusDashboardsUrlSlugsUrlSlugServiceImpacts: t.procedure
    .input(
      v.object({
        url_slug: v.string(),
        'additional_fields[]': v.optional(
          v.picklist(['services.highest_impacting_priority', 'total_impacted_count']),
        ),
      }),
    )
    .output(
      v.intersect([
        LiveListResponseSchema,
        v.partial(v.object({ services: v.array(ImpactSchema) })),
        v.partial(
          v.object({
            additional_fields: v.partial(
              v.object({ total_impacted_count: v.pipe(v.number(), v.integer()) }),
            ),
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
