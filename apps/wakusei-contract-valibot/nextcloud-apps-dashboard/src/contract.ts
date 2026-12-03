import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        sinceIds: v.optional(v.string()),
        limit: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(30n),
            ),
            '7',
          ),
        ),
        'widgets[]': v.optional(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            [],
          ),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.record(v.string(), v.array(WidgetItemSchema)),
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
      v.object({
        sinceIds: v.optional(v.string()),
        limit: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(30n),
            ),
            '7',
          ),
        ),
        'widgets[]': v.optional(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            [],
          ),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.record(v.string(), WidgetItemsSchema) }),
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
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.record(v.string(), WidgetSchema) }),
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
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.object({ layout: v.array(v.string()) }) }),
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
    .input(v.object({ layout: v.pipe(v.array(v.string()), v.description('The new layout')) }))
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.object({ layout: v.array(v.string()) }) }),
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
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.object({ statuses: v.array(v.string()) }) }),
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
    .input(v.object({ statuses: v.pipe(v.array(v.string()), v.description('The new statuses')) }))
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.object({ statuses: v.array(v.string()) }) }),
      }),
    ),
}
