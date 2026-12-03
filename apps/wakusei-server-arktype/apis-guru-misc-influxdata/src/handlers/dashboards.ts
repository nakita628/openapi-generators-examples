import { os } from '@orpc/server'
import { type } from 'arktype'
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

export const getDashboards = os
  .route({
    method: 'GET',
    path: '/dashboards',
    tags: ['Dashboards'],
    summary: 'List all dashboards',
    successDescription: 'All dashboards',
  })
  .input(
    type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'descending?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'owner?': type('string'),
      'sortBy?': type("'ID' | 'CreatedAt' | 'UpdatedAt'"),
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'orgID?': type('string'),
      'org?': type('string'),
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
    successDescription: 'Added dashboard',
  })
  .input(CreateDashboardRequestSchema)
  .output(type(DashboardSchema).or(DashboardWithViewPropertiesSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDashboardsDashboardID = os
  .route({
    method: 'GET',
    path: '/dashboards/{dashboardID}',
    tags: ['Dashboards'],
    summary: 'Retrieve a Dashboard',
    successDescription: 'Retrieve a single dashboard',
  })
  .input(type({ dashboardID: type('string'), 'include?': type("'properties'") }))
  .output(type(DashboardSchema).or(DashboardWithViewPropertiesSchema))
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
  .input(type({ dashboardID: type('string') }))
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
    type({
      dashboardID: type('string'),
      'cells?': CellWithViewPropertiesSchema,
      'description?': type('string').describe(
        'optional, when provided will replace the description',
      ),
      'name?': type('string').describe('optional, when provided will replace the name'),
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
    type({
      dashboardID: type('string'),
      'h?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'name?': type('string'),
      'usingView?': type('string').describe('Makes a copy of the provided view.'),
      'w?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'x?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'y?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
  .input(type({ dashboardID: type('string') }))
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
  .input(type({ dashboardID: type('string'), cellID: type('string') }))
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
    type({
      dashboardID: type('string'),
      cellID: type('string'),
      'h?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'w?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'x?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'y?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
  .input(type({ dashboardID: type('string'), cellID: type('string') }))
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
    type({
      dashboardID: type('string'),
      cellID: type('string'),
      'id?': type('string'),
      'links?': type({ 'self?': 'string' }),
      name: type('string'),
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
  .input(type({ dashboardID: type('string') }))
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
  .input(type({ dashboardID: type('string'), 'labelID?': type('string') }))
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
  .input(type({ dashboardID: type('string'), labelID: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDashboardsDashboardIDMembers = os
  .route({
    method: 'GET',
    path: '/dashboards/{dashboardID}/members',
    tags: ['Dashboards'],
    summary: 'List all dashboard members',
    successDescription: 'A list of users who have member privileges for a dashboard',
  })
  .input(type({ dashboardID: type('string') }))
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
  .input(type({ dashboardID: type('string'), id: type('string'), 'name?': type('string') }))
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
  .input(type({ userID: type('string'), dashboardID: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDashboardsDashboardIDOwners = os
  .route({
    method: 'GET',
    path: '/dashboards/{dashboardID}/owners',
    tags: ['Dashboards'],
    summary: 'List all dashboard owners',
    successDescription: 'A list of users who have owner privileges for a dashboard',
  })
  .input(type({ dashboardID: type('string') }))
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
  .input(type({ dashboardID: type('string'), id: type('string'), 'name?': type('string') }))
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
  .input(type({ userID: type('string'), dashboardID: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
