import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CellSchema,
  CellWithViewPropertiesSchema,
  CreateDashboardRequestSchema,
  DashboardSchema,
  DashboardWithViewPropertiesSchema,
  DashboardsSchema,
  LabelResponseSchema,
  LabelsResponseSchema,
  ResourceMemberSchema,
  ResourceMembersSchema,
  ResourceOwnerSchema,
  ResourceOwnersSchema,
  ViewPropertiesSchema,
  ViewSchema,
} from '../components'

export const getDashboardsDashboardID = os
  .route({
    method: 'GET',
    path: '/dashboards/{dashboardID}',
    tags: ['Dashboards'],
    summary: 'Retrieve a dashboard',
    successDescription: 'Retrieve a single dashboard',
  })
  .input(v.object({ dashboardID: v.string(), include: v.optional(v.literal('properties')) }))
  .output(v.union([DashboardSchema, DashboardWithViewPropertiesSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDashboardsDashboardID = os
  .route({
    method: 'DELETE',
    path: '/dashboards/{dashboardID}',
    tags: ['Dashboards'],
    summary: 'Delete a dashboard',
    successStatus: 204,
    successDescription: 'Delete has been accepted',
  })
  .input(v.object({ dashboardID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDashboardsDashboardID = os
  .route({
    method: 'PATCH',
    path: '/dashboards/{dashboardID}',
    tags: ['Dashboards'],
    summary: 'Update a dashboard',
    successDescription: 'Updated dashboard',
  })
  .input(
    v.object({
      dashboardID: v.string(),
      name: v.optional(
        v.pipe(v.string(), v.description('optional, when provided will replace the name')),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('optional, when provided will replace the description')),
      ),
      cells: v.optional(CellWithViewPropertiesSchema),
    }),
  )
  .output(DashboardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDashboardsDashboardIDCells = os
  .route({
    method: 'POST',
    path: '/dashboards/{dashboardID}/cells',
    tags: ['Cells', 'Dashboards'],
    summary: 'Create a dashboard cell',
    successStatus: 201,
    successDescription: 'Cell successfully added',
  })
  .input(
    v.object({
      dashboardID: v.string(),
      name: v.optional(v.string()),
      x: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      y: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      w: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      h: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      usingView: v.optional(
        v.pipe(v.string(), v.description('Makes a copy of the provided view.')),
      ),
    }),
  )
  .output(CellSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDashboardsDashboardIDCells = os
  .route({
    method: 'PUT',
    path: '/dashboards/{dashboardID}/cells',
    tags: ['Cells', 'Dashboards'],
    summary: 'Replace cells in a dashboard',
    description:
      'Replaces all cells in a dashboard. This is used primarily to update the positional information of all cells.',
    successStatus: 201,
    successDescription: 'Replaced dashboard cells',
  })
  .input(v.object({ dashboardID: v.string() }))
  .output(DashboardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDashboardsDashboardIDCellsCellID = os
  .route({
    method: 'DELETE',
    path: '/dashboards/{dashboardID}/cells/{cellID}',
    tags: ['Cells', 'Dashboards'],
    summary: 'Delete a dashboard cell',
    successStatus: 204,
    successDescription: 'Cell successfully deleted',
  })
  .input(v.object({ dashboardID: v.string(), cellID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDashboardsDashboardIDCellsCellID = os
  .route({
    method: 'PATCH',
    path: '/dashboards/{dashboardID}/cells/{cellID}',
    tags: ['Cells', 'Dashboards'],
    summary: 'Update the non-positional information related to a cell',
    description:
      "Updates the non positional information related to a cell. Updates to a single cell's positional data could cause grid conflicts.",
    successDescription: 'Updated dashboard cell',
  })
  .input(
    v.object({
      dashboardID: v.string(),
      cellID: v.string(),
      x: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      y: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      w: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      h: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
    }),
  )
  .output(CellSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDashboardsDashboardIDCellsCellIDView = os
  .route({
    method: 'GET',
    path: '/dashboards/{dashboardID}/cells/{cellID}/view',
    tags: ['Cells', 'Dashboards', 'Views'],
    summary: 'Retrieve the view for a cell',
    successDescription: 'A dashboard cells view',
  })
  .input(v.object({ dashboardID: v.string(), cellID: v.string() }))
  .output(ViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDashboardsDashboardIDCellsCellIDView = os
  .route({
    method: 'PATCH',
    path: '/dashboards/{dashboardID}/cells/{cellID}/view',
    tags: ['Cells', 'Dashboards', 'Views'],
    summary: 'Update the view for a cell',
    successDescription: 'Updated cell view',
  })
  .input(
    v.object({
      dashboardID: v.string(),
      cellID: v.string(),
      links: v.optional(
        v.pipe(v.partial(v.object({ self: v.string() })), v.metadata({ readOnly: true })),
      ),
      id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      name: v.string(),
      properties: ViewPropertiesSchema,
    }),
  )
  .output(ViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDashboardsDashboardIDLabels = os
  .route({
    method: 'GET',
    path: '/dashboards/{dashboardID}/labels',
    tags: ['Dashboards'],
    summary: 'List all labels for a dashboard',
    successDescription: 'A list of all labels for a dashboard',
  })
  .input(v.object({ dashboardID: v.string() }))
  .output(LabelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDashboardsDashboardIDLabels = os
  .route({
    method: 'POST',
    path: '/dashboards/{dashboardID}/labels',
    tags: ['Dashboards'],
    summary: 'Add a label to a dashboard',
    successStatus: 201,
    successDescription: 'The label added to the dashboard',
  })
  .input(
    v.object({
      dashboardID: v.string(),
      labelID: v.pipe(v.string(), v.description('A label ID.\nSpecifies the label to attach.\n')),
    }),
  )
  .output(LabelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDashboardsDashboardIDLabelsLabelID = os
  .route({
    method: 'DELETE',
    path: '/dashboards/{dashboardID}/labels/{labelID}',
    tags: ['Dashboards'],
    summary: 'Delete a label from a dashboard',
    successStatus: 204,
    successDescription: 'Delete has been accepted',
  })
  .input(v.object({ dashboardID: v.string(), labelID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDashboardsDashboardIDMembers = os
  .route({
    method: 'GET',
    path: '/dashboards/{dashboardID}/members',
    tags: ['Dashboards'],
    summary: 'List all dashboard members',
    successDescription: 'A list of users who have member privileges for a dashboard',
  })
  .input(v.object({ dashboardID: v.string() }))
  .output(ResourceMembersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDashboardsDashboardIDMembers = os
  .route({
    method: 'POST',
    path: '/dashboards/{dashboardID}/members',
    tags: ['Dashboards'],
    summary: 'Add a member to a dashboard',
    successStatus: 201,
    successDescription: 'Added to dashboard members',
  })
  .input(
    v.object({
      dashboardID: v.string(),
      id: v.pipe(v.string(), v.description('The ID of the user to add to the resource.\n')),
      name: v.optional(
        v.pipe(v.string(), v.description('The name of the user to add to the resource.\n')),
      ),
    }),
  )
  .output(ResourceMemberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDashboardsDashboardIDMembersUserID = os
  .route({
    method: 'DELETE',
    path: '/dashboards/{dashboardID}/members/{userID}',
    tags: ['Dashboards'],
    summary: 'Remove a member from a dashboard',
    successStatus: 204,
    successDescription: 'Member removed',
  })
  .input(v.object({ userID: v.string(), dashboardID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDashboardsDashboardIDOwners = os
  .route({
    method: 'GET',
    path: '/dashboards/{dashboardID}/owners',
    tags: ['Dashboards'],
    summary: 'List all dashboard owners',
    successDescription: 'A list of users who have owner privileges for a dashboard',
  })
  .input(v.object({ dashboardID: v.string() }))
  .output(ResourceOwnersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDashboardsDashboardIDOwners = os
  .route({
    method: 'POST',
    path: '/dashboards/{dashboardID}/owners',
    tags: ['Dashboards'],
    summary: 'Add an owner to a dashboard',
    successStatus: 201,
    successDescription: 'Added to dashboard owners',
  })
  .input(
    v.object({
      dashboardID: v.string(),
      id: v.pipe(v.string(), v.description('The ID of the user to add to the resource.\n')),
      name: v.optional(
        v.pipe(v.string(), v.description('The name of the user to add to the resource.\n')),
      ),
    }),
  )
  .output(ResourceOwnerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDashboardsDashboardIDOwnersUserID = os
  .route({
    method: 'DELETE',
    path: '/dashboards/{dashboardID}/owners/{userID}',
    tags: ['Dashboards'],
    summary: 'Remove an owner from a dashboard',
    successStatus: 204,
    successDescription: 'Owner removed',
  })
  .input(v.object({ userID: v.string(), dashboardID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDashboards = os
  .route({
    method: 'GET',
    path: '/dashboards',
    tags: ['Dashboards'],
    summary: 'List dashboards',
    description:
      'Lists [dashboards](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#dashboard).\n\n#### Related guides\n\n- [Manage dashboards](https://docs.influxdata.com/influxdb/cloud/visualize-data/dashboards/).\n',
    successDescription: 'Success. The response body contains dashboards.',
  })
  .input(
    v.object({
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      descending: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      owner: v.optional(v.string()),
      sortBy: v.optional(v.picklist(['ID', 'CreatedAt', 'UpdatedAt'])),
      id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      orgID: v.optional(v.string()),
      org: v.optional(v.string()),
    }),
  )
  .output(DashboardsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDashboards = os
  .route({
    method: 'POST',
    path: '/dashboards',
    tags: ['Dashboards'],
    summary: 'Create a dashboard',
    successStatus: 201,
    successDescription: 'Success. The dashboard is created.',
  })
  .input(CreateDashboardRequestSchema)
  .output(v.union([DashboardSchema, DashboardWithViewPropertiesSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
