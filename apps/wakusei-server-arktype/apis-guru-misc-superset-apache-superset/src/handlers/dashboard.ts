import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ChartEntityResponseSchemaSchema,
  DashboardDatasetSchemaSchema,
  DashboardGetResponseSchemaSchema,
  DashboardRestApiGetListSchema,
  DashboardRestApiPostSchema,
  DashboardRestApiPutSchema,
  GetDeleteIdsSchemaSchema,
  GetExportIdsSchemaSchema,
  GetFavStarIdsSchemaSchema,
  GetInfoSchemaSchema,
  GetListSchemaSchema,
  GetRelatedSchemaSchema,
  RelatedResponseSchemaSchema,
  ThumbnailQuerySchemaSchema,
} from '../components'

export const getDashboard = os
  .route({
    method: 'GET',
    path: '/dashboard/',
    tags: ['Dashboards'],
    description:
      'Get a list of dashboards, use Rison or JSON query parameters for filtering, sorting, pagination and  for selecting specific columns and metadata.',
    successDescription: 'Items from Model',
  })
  .input(type({ 'q?': GetListSchemaSchema }))
  .output(
    type({
      'count?': type('number').describe('The total record count on the backend'),
      'description_columns?': type({
        'column_name?': type('string').describe(
          'The description for the column name. Will be translated by babel',
        ),
      }),
      'ids?': type('string[]').describe(
        "A list of item ids, useful when you don't know the column id",
      ),
      'label_columns?': type({
        'column_name?': type('string').describe(
          'The label for the column name. Will be translated by babel',
        ),
      }),
      'list_columns?': type('string[]').describe('A list of columns'),
      'list_title?': type('string').describe('A title to render. Will be translated by babel'),
      'order_columns?': type('string[]').describe('A list of allowed columns to sort'),
      'result?': type(DashboardRestApiGetListSchema)
        .array()
        .describe('The result from the get list query'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDashboard = os
  .route({
    method: 'POST',
    path: '/dashboard/',
    tags: ['Dashboards'],
    description: 'Create a new Dashboard.',
    successStatus: 201,
    successDescription: 'Dashboard added',
  })
  .input(DashboardRestApiPostSchema)
  .output(type({ 'id?': 'number', 'result?': DashboardRestApiPostSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDashboard = os
  .route({
    method: 'DELETE',
    path: '/dashboard/',
    tags: ['Dashboards'],
    description: 'Deletes multiple Dashboards in a bulk operation.',
    successDescription: 'Dashboard bulk delete',
  })
  .input(type({ 'q?': GetDeleteIdsSchemaSchema }))
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDashboardInfo = os
  .route({
    method: 'GET',
    path: '/dashboard/_info',
    tags: ['Dashboards'],
    description: 'Several metadata information about dashboard API endpoints.',
    successDescription: 'Item from Model',
  })
  .input(type({ 'q?': GetInfoSchemaSchema }))
  .output(
    type({
      'add_columns?': type({}),
      'edit_columns?': type({}),
      'filters?': type({
        'column_name?': type(
          type({
            'name?': type('string').describe('The filter name. Will be translated by babel'),
            'operator?': type('string').describe('The filter operation key to use on list filters'),
          }),
        ).array(),
      }),
      'permissions?': type('string[]').describe('The user permissions for this API resource'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDashboardExport = os
  .route({
    method: 'GET',
    path: '/dashboard/export/',
    tags: ['Dashboards'],
    description: 'Exports multiple Dashboards and downloads them as YAML files.',
    successDescription: 'Dashboard export',
  })
  .input(type({ 'q?': GetExportIdsSchemaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDashboardFavoriteStatus = os
  .route({
    method: 'GET',
    path: '/dashboard/favorite_status/',
    tags: ['Dashboards'],
    description: 'Check favorited dashboards for current user',
    successDescription: 'None',
  })
  .input(type({ 'q?': GetFavStarIdsSchemaSchema }))
  .output(GetFavStarIdsSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDashboardImport = os
  .route({
    method: 'POST',
    path: '/dashboard/import/',
    tags: ['Dashboards'],
    successDescription: 'Dashboard import result',
  })
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDashboardRelatedColumnName = os
  .route({
    method: 'GET',
    path: '/dashboard/related/{column_name}',
    tags: ['Dashboards'],
    description: 'Get a list of all possible owners for a dashboard.',
    successDescription: 'Related column data',
  })
  .input(type({ column_name: type('string'), 'q?': GetRelatedSchemaSchema }))
  .output(RelatedResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDashboardIdOrSlug = os
  .route({
    method: 'GET',
    path: '/dashboard/{id_or_slug}',
    tags: ['Dashboards'],
    description: 'Get a dashboard detail information.',
    successDescription: 'Dashboard',
  })
  .input(type({ id_or_slug: type('string') }))
  .output(type({ 'result?': DashboardGetResponseSchemaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDashboardIdOrSlugCharts = os
  .route({
    method: 'GET',
    path: '/dashboard/{id_or_slug}/charts',
    tags: ['Dashboards'],
    description: 'Get the chart definitions for a given dashboard',
    successDescription: 'Dashboard chart definitions',
  })
  .input(type({ id_or_slug: type('string') }))
  .output(type({ 'result?': type(ChartEntityResponseSchemaSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDashboardIdOrSlugDatasets = os
  .route({
    method: 'GET',
    path: '/dashboard/{id_or_slug}/datasets',
    tags: ['Dashboards'],
    description:
      "Returns a list of a dashboard's datasets. Each dataset includes only the information necessary to render the dashboard's charts.",
    successDescription: 'Dashboard dataset definitions',
  })
  .input(type({ id_or_slug: type('string') }))
  .output(type({ 'result?': type(DashboardDatasetSchemaSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDashboardPk = os
  .route({
    method: 'PUT',
    path: '/dashboard/{pk}',
    tags: ['Dashboards'],
    description: 'Changes a Dashboard.',
    successDescription: 'Dashboard changed',
  })
  .input(
    type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'css?': type('string | null').describe('Override CSS for the dashboard.'),
      'dashboard_title?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
      )
        .or('null')
        .describe('A title for the dashboard.'),
      'json_metadata?': type('string | null').describe(
        'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
      ),
      'owners?': type(
        type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
          'Owner are users ids allowed to delete or change this dashboard. If left empty you will be one of the owners of the dashboard.',
        ),
      ).array(),
      'position_json?': type('string | null').describe(
        'This json object describes the positioning of the widgets in the dashboard. It is dynamically generated when adjusting the widgets size and positions by using drag & drop in the dashboard view',
      ),
      'published?': type('boolean | null').describe(
        'Determines whether or not this dashboard is visible in the list of all dashboards.',
      ),
      'roles?': type(
        type('number.integer >= -2147483648 & number.integer <= 2147483647 | null').describe(
          'Roles is a list which defines access to the dashboard. These roles are always applied in addition to restrictions on dataset level access. If no roles defined then the dashboard is available to all roles.',
        ),
      ).array(),
      'slug?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      )
        .or('null')
        .describe('Unique identifying part for the web address of the dashboard.'),
    }),
  )
  .output(type({ 'id?': 'number', 'result?': DashboardRestApiPutSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDashboardPk = os
  .route({
    method: 'DELETE',
    path: '/dashboard/{pk}',
    tags: ['Dashboards'],
    description: 'Deletes a Dashboard.',
    successDescription: 'Dashboard deleted',
  })
  .input(
    type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDashboardPkThumbnailDigest = os
  .route({
    method: 'GET',
    path: '/dashboard/{pk}/thumbnail/{digest}/',
    tags: ['Dashboards'],
    description: 'Compute async or get already computed dashboard thumbnail from cache.',
    successDescription: 'Dashboard thumbnail image',
  })
  .input(
    type({
      pk: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      digest: type('string'),
      'q?': ThumbnailQuerySchemaSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
