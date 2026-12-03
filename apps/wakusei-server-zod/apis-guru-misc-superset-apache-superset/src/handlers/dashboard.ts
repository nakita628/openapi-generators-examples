import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ q: GetListSchemaSchema.exactOptional() }))
  .output(
    z.object({
      count: z
        .number()
        .meta({ description: 'The total record count on the backend' })
        .exactOptional(),
      description_columns: z
        .object({
          column_name: z
            .string()
            .meta({
              description: 'The description for the column name. Will be translated by babel',
              examples: ['A Nice description for the column'],
            })
            .exactOptional(),
        })
        .exactOptional(),
      ids: z
        .array(z.string())
        .meta({ description: "A list of item ids, useful when you don't know the column id" })
        .exactOptional(),
      label_columns: z
        .object({
          column_name: z
            .string()
            .meta({
              description: 'The label for the column name. Will be translated by babel',
              examples: ['A Nice label for the column'],
            })
            .exactOptional(),
        })
        .exactOptional(),
      list_columns: z.array(z.string()).meta({ description: 'A list of columns' }).exactOptional(),
      list_title: z
        .string()
        .meta({
          description: 'A title to render. Will be translated by babel',
          examples: ['List Items'],
        })
        .exactOptional(),
      order_columns: z
        .array(z.string())
        .meta({ description: 'A list of allowed columns to sort' })
        .exactOptional(),
      result: z
        .array(DashboardRestApiGetListSchema)
        .meta({ description: 'The result from the get list query' })
        .exactOptional(),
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
  .output(
    z.object({
      id: z.number().exactOptional(),
      result: DashboardRestApiPostSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDashboard = os
  .route({
    method: 'DELETE',
    path: '/dashboard/',
    tags: ['Dashboards'],
    description: 'Deletes multiple Dashboards in a bulk operation.',
    successDescription: 'Dashboard bulk delete',
  })
  .input(z.object({ q: GetDeleteIdsSchemaSchema.exactOptional() }))
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDashboardInfo = os
  .route({
    method: 'GET',
    path: '/dashboard/_info',
    tags: ['Dashboards'],
    description: 'Several metadata information about dashboard API endpoints.',
    successDescription: 'Item from Model',
  })
  .input(z.object({ q: GetInfoSchemaSchema.exactOptional() }))
  .output(
    z.object({
      add_columns: z.object({}).exactOptional(),
      edit_columns: z.object({}).exactOptional(),
      filters: z
        .object({
          column_name: z
            .array(
              z.object({
                name: z
                  .string()
                  .meta({ description: 'The filter name. Will be translated by babel' })
                  .exactOptional(),
                operator: z
                  .string()
                  .meta({ description: 'The filter operation key to use on list filters' })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
        })
        .exactOptional(),
      permissions: z
        .array(z.string())
        .meta({ description: 'The user permissions for this API resource' })
        .exactOptional(),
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
  .input(z.object({ q: GetExportIdsSchemaSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDashboardFavoriteStatus = os
  .route({
    method: 'GET',
    path: '/dashboard/favorite_status/',
    tags: ['Dashboards'],
    description: 'Check favorited dashboards for current user',
    successDescription: 'None',
  })
  .input(z.object({ q: GetFavStarIdsSchemaSchema.exactOptional() }))
  .output(GetFavStarIdsSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDashboardImport = os
  .route({
    method: 'POST',
    path: '/dashboard/import/',
    tags: ['Dashboards'],
    successDescription: 'Dashboard import result',
  })
  .output(z.object({ message: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDashboardRelatedColumnName = os
  .route({
    method: 'GET',
    path: '/dashboard/related/{column_name}',
    tags: ['Dashboards'],
    description: 'Get a list of all possible owners for a dashboard.',
    successDescription: 'Related column data',
  })
  .input(z.object({ column_name: z.string(), q: GetRelatedSchemaSchema.exactOptional() }))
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
  .input(z.object({ id_or_slug: z.string() }))
  .output(z.object({ result: DashboardGetResponseSchemaSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDashboardIdOrSlugCharts = os
  .route({
    method: 'GET',
    path: '/dashboard/{id_or_slug}/charts',
    tags: ['Dashboards'],
    description: 'Get the chart definitions for a given dashboard',
    successDescription: 'Dashboard chart definitions',
  })
  .input(z.object({ id_or_slug: z.string() }))
  .output(z.object({ result: z.array(ChartEntityResponseSchemaSchema).exactOptional() }))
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
  .input(z.object({ id_or_slug: z.string() }))
  .output(z.object({ result: z.array(DashboardDatasetSchemaSchema).exactOptional() }))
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
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      css: z
        .string()
        .nullable()
        .meta({ description: 'Override CSS for the dashboard.' })
        .exactOptional(),
      dashboard_title: z
        .string()
        .min(0)
        .max(500)
        .nullable()
        .meta({ description: 'A title for the dashboard.' })
        .exactOptional(),
      json_metadata: z
        .string()
        .nullable()
        .meta({
          description:
            'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
        })
        .exactOptional(),
      owners: z
        .array(
          z
            .int32()
            .nullable()
            .meta({
              description:
                'Owner are users ids allowed to delete or change this dashboard. If left empty you will be one of the owners of the dashboard.',
            }),
        )
        .exactOptional(),
      position_json: z
        .string()
        .nullable()
        .meta({
          description:
            'This json object describes the positioning of the widgets in the dashboard. It is dynamically generated when adjusting the widgets size and positions by using drag & drop in the dashboard view',
        })
        .exactOptional(),
      published: z
        .boolean()
        .nullable()
        .meta({
          description:
            'Determines whether or not this dashboard is visible in the list of all dashboards.',
        })
        .exactOptional(),
      roles: z
        .array(
          z
            .int32()
            .nullable()
            .meta({
              description:
                'Roles is a list which defines access to the dashboard. These roles are always applied in addition to restrictions on dataset level access. If no roles defined then the dashboard is available to all roles.',
            }),
        )
        .exactOptional(),
      slug: z
        .string()
        .min(0)
        .max(255)
        .nullable()
        .meta({ description: 'Unique identifying part for the web address of the dashboard.' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({ id: z.number().exactOptional(), result: DashboardRestApiPutSchema.exactOptional() }),
  )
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
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ message: z.string().exactOptional() }))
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
    z.object({
      pk: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      digest: z.string(),
      q: ThumbnailQuerySchemaSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
