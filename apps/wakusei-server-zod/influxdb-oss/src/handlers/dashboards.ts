import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ dashboardID: z.string(), include: z.literal('properties').exactOptional() }))
  .output(z.xor([DashboardSchema, DashboardWithViewPropertiesSchema]))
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
  .input(z.object({ dashboardID: z.string() }))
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
    z.object({
      dashboardID: z.string(),
      name: z
        .string()
        .meta({ description: 'optional, when provided will replace the name' })
        .exactOptional(),
      description: z
        .string()
        .meta({ description: 'optional, when provided will replace the description' })
        .exactOptional(),
      cells: CellWithViewPropertiesSchema.exactOptional(),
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
    z.object({
      dashboardID: z.string(),
      name: z.string().exactOptional(),
      x: z.int32().exactOptional(),
      y: z.int32().exactOptional(),
      w: z.int32().exactOptional(),
      h: z.int32().exactOptional(),
      usingView: z
        .string()
        .meta({ description: 'Makes a copy of the provided view.' })
        .exactOptional(),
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
  .input(z.object({ dashboardID: z.string() }))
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
  .input(z.object({ dashboardID: z.string(), cellID: z.string() }))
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
    z.object({
      dashboardID: z.string(),
      cellID: z.string(),
      x: z.int32().exactOptional(),
      y: z.int32().exactOptional(),
      w: z.int32().exactOptional(),
      h: z.int32().exactOptional(),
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
  .input(z.object({ dashboardID: z.string(), cellID: z.string() }))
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
    z.object({
      dashboardID: z.string(),
      cellID: z.string(),
      links: z
        .object({ self: z.string().exactOptional() })
        .meta({ readOnly: true })
        .exactOptional(),
      id: z.string().meta({ readOnly: true }).exactOptional(),
      name: z.string(),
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
  .input(z.object({ dashboardID: z.string() }))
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
    z.object({
      dashboardID: z.string(),
      labelID: z.string().meta({ description: 'A label ID.\nSpecifies the label to attach.\n' }),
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
  .input(z.object({ dashboardID: z.string(), labelID: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDashboardsDashboardIDMembers = os
  .route({
    method: 'GET',
    path: '/dashboards/{dashboardID}/members',
    tags: ['Dashboards'],
    summary: 'List all dashboard members',
    successDescription: 'A list of users who have member privileges for a dashboard',
  })
  .input(z.object({ dashboardID: z.string() }))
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
    z.object({
      dashboardID: z.string(),
      id: z.string().meta({ description: 'The ID of the user to add to the resource.\n' }),
      name: z
        .string()
        .meta({ description: 'The name of the user to add to the resource.\n' })
        .exactOptional(),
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
  .input(z.object({ userID: z.string(), dashboardID: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDashboardsDashboardIDOwners = os
  .route({
    method: 'GET',
    path: '/dashboards/{dashboardID}/owners',
    tags: ['Dashboards'],
    summary: 'List all dashboard owners',
    successDescription: 'A list of users who have owner privileges for a dashboard',
  })
  .input(z.object({ dashboardID: z.string() }))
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
    z.object({
      dashboardID: z.string(),
      id: z.string().meta({ description: 'The ID of the user to add to the resource.\n' }),
      name: z
        .string()
        .meta({ description: 'The name of the user to add to the resource.\n' })
        .exactOptional(),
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
  .input(z.object({ userID: z.string(), dashboardID: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDashboards = os
  .route({
    method: 'GET',
    path: '/dashboards',
    tags: ['Dashboards'],
    summary: 'List dashboards',
    description:
      'Lists [dashboards](https://docs.influxdata.com/influxdb/latest/reference/glossary/#dashboard).\n\n#### Related guides\n\n- [Manage dashboards](https://docs.influxdata.com/influxdb/latest/visualize-data/dashboards/).\n',
    successDescription: 'Success. The response body contains dashboards.',
  })
  .input(
    z.object({
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .exactOptional(),
      descending: z.stringbool().default(false).exactOptional(),
      owner: z.string().exactOptional(),
      sortBy: z.enum(['ID', 'CreatedAt', 'UpdatedAt']).exactOptional(),
      id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      orgID: z.string().exactOptional(),
      org: z.string().exactOptional(),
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
  .output(z.xor([DashboardSchema, DashboardWithViewPropertiesSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
