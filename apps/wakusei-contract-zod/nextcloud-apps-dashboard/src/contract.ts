import { oc } from '@orpc/contract'
import * as z from 'zod'
import { OCSMetaSchema, WidgetItemSchema, WidgetItemsSchema, WidgetSchema } from './components'

export const contract = {
  getOcsV2PhpAppsDashboardApiV1WidgetItems: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/apps/dashboard/api/v1/widget-items',
      tags: ['dashboard_api'],
      summary: 'Get the items for the widgets',
      successDescription: 'Widget items returned',
    })
    .input(
      z.object({
        sinceIds: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(30n)).default(7n).exactOptional(),
        'widgets[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.record(z.string(), z.array(WidgetItemSchema)),
        }),
      }),
    ),
  getOcsV2PhpAppsDashboardApiV2WidgetItems: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/apps/dashboard/api/v2/widget-items',
      tags: ['dashboard_api'],
      summary: 'Get the items for the widgets',
      successDescription: 'Widget items returned',
    })
    .input(
      z.object({
        sinceIds: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(30n)).default(7n).exactOptional(),
        'widgets[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), WidgetItemsSchema) }),
      }),
    ),
  getOcsV2PhpAppsDashboardApiV1Widgets: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/apps/dashboard/api/v1/widgets',
      tags: ['dashboard_api'],
      summary: 'Get the widgets',
      successDescription: 'Widgets returned',
    })
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), WidgetSchema) }),
      }),
    ),
  getOcsV2PhpAppsDashboardApiV3Layout: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/apps/dashboard/api/v3/layout',
      tags: ['dashboard_api'],
      summary: 'Get the layout',
      successDescription: 'Layout returned',
    })
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.object({ layout: z.array(z.string()) }) }),
      }),
    ),
  postOcsV2PhpAppsDashboardApiV3Layout: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/apps/dashboard/api/v3/layout',
      tags: ['dashboard_api'],
      summary: 'Update the layout',
      successDescription: 'Statuses updated successfully',
    })
    .input(z.object({ layout: z.array(z.string()).meta({ description: 'The new layout' }) }))
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.object({ layout: z.array(z.string()) }) }),
      }),
    ),
  getOcsV2PhpAppsDashboardApiV3Statuses: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/apps/dashboard/api/v3/statuses',
      tags: ['dashboard_api'],
      summary: 'Get the statuses',
      successDescription: 'Statuses returned',
    })
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.object({ statuses: z.array(z.string()) }) }),
      }),
    ),
  postOcsV2PhpAppsDashboardApiV3Statuses: oc
    .route({
      method: 'POST',
      path: '/ocs/v2.php/apps/dashboard/api/v3/statuses',
      tags: ['dashboard_api'],
      summary: 'Update the statuses',
      successDescription: 'Statuses updated successfully',
    })
    .input(z.object({ statuses: z.array(z.string()).meta({ description: 'The new statuses' }) }))
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.object({ statuses: z.array(z.string()) }) }),
      }),
    ),
}
