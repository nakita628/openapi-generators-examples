import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CursorPaginationSchema,
  ImpactSchema,
  LiveListResponseSchema,
  StatusDashboardSchema,
} from '../components'

export const getStatusDashboards = os
  .route({
    method: 'GET',
    path: '/status_dashboards',
    tags: ['Status Dashboards'],
    summary: 'List Status Dashboards',
    description:
      "Get all your account's custom Status Dashboard views.\n\nScoped OAuth requires: `status_dashboards.read`\n",
  })
  .output(
    v.intersect([
      CursorPaginationSchema,
      v.partial(v.object({ status_dashboards: v.array(StatusDashboardSchema) })),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatusDashboardsId = os
  .route({
    method: 'GET',
    path: '/status_dashboards/{id}',
    tags: ['Status Dashboards'],
    summary: 'Get a single Status Dashboard by `id`',
    description:
      'Get a Status Dashboard by its PagerDuty `id`.\n\nScoped OAuth requires: `status_dashboards.read`\n',
  })
  .input(v.object({ id: v.string() }))
  .output(v.partial(v.object({ status_dashboard: StatusDashboardSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatusDashboardsIdServiceImpacts = os
  .route({
    method: 'GET',
    path: '/status_dashboards/{id}/service_impacts',
    tags: ['Status Dashboards'],
    summary: 'Get impacted Business Services for a Status Dashboard by `id`.',
    description:
      'Get impacted Business Services for a Status Dashboard by `id`\n\nThis endpoint does not return an exhaustive list of Business Services but rather provides access to the most impacted on the specified Status Dashboard up to the limit of 200.\n\nThe returned Business Services are sorted first by Impact, secondarily by most recently impacted, and finally by name.\n\nTo get Impact information about a specific Business Service on the Status Dashboard that does not appear in the Impact-sorted response, use the `ids[]` parameter on the `/business_services/impacts` endpoint.\n\nScoped OAuth requires: `status_dashboards.read`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatusDashboardsUrlSlugsUrlSlug = os
  .route({
    method: 'GET',
    path: '/status_dashboards/url_slugs/{url_slug}',
    tags: ['Status Dashboards'],
    summary: 'Get a single Status Dashboard by `url_slug`',
    description:
      'Get a Status Dashboard by its PagerDuty `url_slug`.  A `url_slug` is a human-readable reference\nfor a custom Status Dashboard that may be created or changed in the UI. It will generally be a `dash-separated-string-like-this`.\n\nScoped OAuth requires: `status_dashboards.read`\n',
  })
  .input(v.object({ url_slug: v.string() }))
  .output(v.partial(v.object({ status_dashboard: StatusDashboardSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatusDashboardsUrlSlugsUrlSlugServiceImpacts = os
  .route({
    method: 'GET',
    path: '/status_dashboards/url_slugs/{url_slug}/service_impacts',
    tags: ['Status Dashboards'],
    summary: 'Get impacted Business Services for a  Status Dashboard by `url_slug`',
    description:
      'Get Business Service Impacts for the Business Services on a Status Dashboard by its `url_slug`. A `url_slug` is a human-readable reference\nfor a custom Status Dashboard that may be created or changed in the UI. It will generally be a `dash-separated-string-like-this`.\n\nThis endpoint does not return an exhaustive list of Business Services but rather provides access to the most impacted on the Status Dashboard up to the limit of 200.\n\nThe returned Business Services are sorted first by Impact, secondarily by most recently impacted, and finally by name.\n\nTo get impact information about a specific Business Service on the Status Dashboard that does not appear in the Impact-sored response, use the `ids[]` parameter on the `/business_services/impacts` endpoint.\n\nScoped OAuth requires: `status_dashboards.read`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
