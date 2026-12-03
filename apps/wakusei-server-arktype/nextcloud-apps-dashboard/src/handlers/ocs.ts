import { os } from '@orpc/server'
import { type } from 'arktype'
import { OCSMetaSchema, WidgetItemSchema, WidgetItemsSchema, WidgetSchema } from '../components'

export const getOcsV2PhpAppsDashboardApiV1WidgetItems = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/dashboard/api/v1/widget-items',
    tags: ['dashboard_api'],
    summary: 'Get the items for the widgets',
    successDescription: 'Widget items returned',
  })
  .input(
    type({
      'sinceIds?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 30n || ctx.mustBe('at most 30')),
      'widgets[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(
    type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type({ '[string]': type(WidgetItemSchema).array() }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsDashboardApiV2WidgetItems = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/dashboard/api/v2/widget-items',
    tags: ['dashboard_api'],
    summary: 'Get the items for the widgets',
    successDescription: 'Widget items returned',
  })
  .input(
    type({
      'sinceIds?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 30n || ctx.mustBe('at most 30')),
      'widgets[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(
    type({ ocs: type({ meta: OCSMetaSchema, data: type({ '[string]': WidgetItemsSchema }) }) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsDashboardApiV1Widgets = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/dashboard/api/v1/widgets',
    tags: ['dashboard_api'],
    summary: 'Get the widgets',
    successDescription: 'Widgets returned',
  })
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ '[string]': WidgetSchema }) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsDashboardApiV3Layout = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/dashboard/api/v3/layout',
    tags: ['dashboard_api'],
    summary: 'Get the layout',
    successDescription: 'Layout returned',
  })
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ layout: 'string[]' }) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsDashboardApiV3Layout = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/dashboard/api/v3/layout',
    tags: ['dashboard_api'],
    summary: 'Update the layout',
    successDescription: 'Statuses updated successfully',
  })
  .input(type({ layout: type('string[]').describe('The new layout') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ layout: 'string[]' }) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsDashboardApiV3Statuses = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/dashboard/api/v3/statuses',
    tags: ['dashboard_api'],
    summary: 'Get the statuses',
    successDescription: 'Statuses returned',
  })
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ statuses: 'string[]' }) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsDashboardApiV3Statuses = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/dashboard/api/v3/statuses',
    tags: ['dashboard_api'],
    summary: 'Update the statuses',
    successDescription: 'Statuses updated successfully',
  })
  .input(type({ statuses: type('string[]').describe('The new statuses') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ statuses: 'string[]' }) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
