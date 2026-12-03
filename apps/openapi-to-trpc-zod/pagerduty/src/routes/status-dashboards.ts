import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.intersection(
        CursorPaginationSchema,
        z.object({ status_dashboards: z.array(StatusDashboardSchema).exactOptional() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusDashboardsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ status_dashboard: StatusDashboardSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusDashboardsIdServiceImpacts: t.procedure
    .input(
      z.object({
        id: z.string(),
        'additional_fields[]': z
          .enum(['services.highest_impacting_priority', 'total_impacted_count'])
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.intersection(
          LiveListResponseSchema,
          z.object({ services: z.array(ImpactSchema).exactOptional() }),
        ),
        z.object({
          additional_fields: z
            .object({ total_impacted_count: z.int().exactOptional() })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusDashboardsUrlSlugsUrlSlug: t.procedure
    .input(z.object({ url_slug: z.string() }))
    .output(z.object({ status_dashboard: StatusDashboardSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusDashboardsUrlSlugsUrlSlugServiceImpacts: t.procedure
    .input(
      z.object({
        url_slug: z.string(),
        'additional_fields[]': z
          .enum(['services.highest_impacting_priority', 'total_impacted_count'])
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.intersection(
          LiveListResponseSchema,
          z.object({ services: z.array(ImpactSchema).exactOptional() }),
        ),
        z.object({
          additional_fields: z
            .object({ total_impacted_count: z.int().exactOptional() })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
