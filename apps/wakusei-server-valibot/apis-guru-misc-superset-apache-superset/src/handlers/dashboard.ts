import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ q: v.optional(GetListSchemaSchema) }))
  .output(
    v.partial(
      v.object({
        count: v.pipe(v.number(), v.description('The total record count on the backend')),
        description_columns: v.partial(
          v.object({
            column_name: v.pipe(
              v.string(),
              v.description('The description for the column name. Will be translated by babel'),
              v.metadata({ examples: ['A Nice description for the column'] }),
            ),
          }),
        ),
        ids: v.pipe(
          v.array(v.string()),
          v.description("A list of item ids, useful when you don't know the column id"),
        ),
        label_columns: v.partial(
          v.object({
            column_name: v.pipe(
              v.string(),
              v.description('The label for the column name. Will be translated by babel'),
              v.metadata({ examples: ['A Nice label for the column'] }),
            ),
          }),
        ),
        list_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
        list_title: v.pipe(
          v.string(),
          v.description('A title to render. Will be translated by babel'),
          v.metadata({ examples: ['List Items'] }),
        ),
        order_columns: v.pipe(
          v.array(v.string()),
          v.description('A list of allowed columns to sort'),
        ),
        result: v.pipe(
          v.array(DashboardRestApiGetListSchema),
          v.description('The result from the get list query'),
        ),
      }),
    ),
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
  .output(v.partial(v.object({ id: v.number(), result: DashboardRestApiPostSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDashboard = os
  .route({
    method: 'DELETE',
    path: '/dashboard/',
    tags: ['Dashboards'],
    description: 'Deletes multiple Dashboards in a bulk operation.',
    successDescription: 'Dashboard bulk delete',
  })
  .input(v.object({ q: v.optional(GetDeleteIdsSchemaSchema) }))
  .output(v.partial(v.object({ message: v.string() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDashboardInfo = os
  .route({
    method: 'GET',
    path: '/dashboard/_info',
    tags: ['Dashboards'],
    description: 'Several metadata information about dashboard API endpoints.',
    successDescription: 'Item from Model',
  })
  .input(v.object({ q: v.optional(GetInfoSchemaSchema) }))
  .output(
    v.partial(
      v.object({
        add_columns: v.object({}),
        edit_columns: v.object({}),
        filters: v.partial(
          v.object({
            column_name: v.array(
              v.partial(
                v.object({
                  name: v.pipe(
                    v.string(),
                    v.description('The filter name. Will be translated by babel'),
                  ),
                  operator: v.pipe(
                    v.string(),
                    v.description('The filter operation key to use on list filters'),
                  ),
                }),
              ),
            ),
          }),
        ),
        permissions: v.pipe(
          v.array(v.string()),
          v.description('The user permissions for this API resource'),
        ),
      }),
    ),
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
  .input(v.object({ q: v.optional(GetExportIdsSchemaSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDashboardFavoriteStatus = os
  .route({
    method: 'GET',
    path: '/dashboard/favorite_status/',
    tags: ['Dashboards'],
    description: 'Check favorited dashboards for current user',
    successDescription: 'None',
  })
  .input(v.object({ q: v.optional(GetFavStarIdsSchemaSchema) }))
  .output(GetFavStarIdsSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDashboardImport = os
  .route({
    method: 'POST',
    path: '/dashboard/import/',
    tags: ['Dashboards'],
    successDescription: 'Dashboard import result',
  })
  .output(v.partial(v.object({ message: v.string() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDashboardRelatedColumnName = os
  .route({
    method: 'GET',
    path: '/dashboard/related/{column_name}',
    tags: ['Dashboards'],
    description: 'Get a list of all possible owners for a dashboard.',
    successDescription: 'Related column data',
  })
  .input(v.object({ column_name: v.string(), q: v.optional(GetRelatedSchemaSchema) }))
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
  .input(v.object({ id_or_slug: v.string() }))
  .output(v.partial(v.object({ result: DashboardGetResponseSchemaSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDashboardIdOrSlugCharts = os
  .route({
    method: 'GET',
    path: '/dashboard/{id_or_slug}/charts',
    tags: ['Dashboards'],
    description: 'Get the chart definitions for a given dashboard',
    successDescription: 'Dashboard chart definitions',
  })
  .input(v.object({ id_or_slug: v.string() }))
  .output(v.partial(v.object({ result: v.array(ChartEntityResponseSchemaSchema) })))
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
  .input(v.object({ id_or_slug: v.string() }))
  .output(v.partial(v.object({ result: v.array(DashboardDatasetSchemaSchema) })))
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
    v.object({
      pk: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      css: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Override CSS for the dashboard.')),
      ),
      dashboard_title: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(500))),
          v.description('A title for the dashboard.'),
        ),
      ),
      json_metadata: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
          ),
        ),
      ),
      owners: v.optional(
        v.array(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Owner are users ids allowed to delete or change this dashboard. If left empty you will be one of the owners of the dashboard.',
            ),
          ),
        ),
      ),
      position_json: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'This json object describes the positioning of the widgets in the dashboard. It is dynamically generated when adjusting the widgets size and positions by using drag & drop in the dashboard view',
          ),
        ),
      ),
      published: v.optional(
        v.pipe(
          v.nullable(v.boolean()),
          v.description(
            'Determines whether or not this dashboard is visible in the list of all dashboards.',
          ),
        ),
      ),
      roles: v.optional(
        v.array(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Roles is a list which defines access to the dashboard. These roles are always applied in addition to restrictions on dataset level access. If no roles defined then the dashboard is available to all roles.',
            ),
          ),
        ),
      ),
      slug: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255))),
          v.description('Unique identifying part for the web address of the dashboard.'),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ id: v.number(), result: DashboardRestApiPutSchema })))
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
    v.object({
      pk: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.partial(v.object({ message: v.string() })))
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
    v.object({
      pk: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      digest: v.string(),
      q: v.optional(ThumbnailQuerySchemaSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
