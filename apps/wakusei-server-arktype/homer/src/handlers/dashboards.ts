import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DashboardElementSchema,
  DashboardListResponseSchema,
  DashboardResponseSchema,
  IdResponseSchema,
} from '../components'

export const getDashboards = os
  .route({
    method: 'GET',
    path: '/dashboards',
    tags: ['Dashboards'],
    summary: 'List dashboards',
    successDescription: 'Dashboards',
  })
  .input(
    type({
      'page[limit]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'page[cursor]?': type('string'),
      'sort?': type('string'),
    }),
  )
  .output(DashboardListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDashboards = os
  .route({
    method: 'POST',
    path: '/dashboards',
    tags: ['Dashboards'],
    summary: 'Create dashboard',
    successStatus: 201,
  })
  .input(DashboardElementSchema)
  .output(IdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDashboardsDashboardId = os
  .route({
    method: 'GET',
    path: '/dashboards/{dashboardId}',
    tags: ['Dashboards'],
    summary: 'Get dashboard',
    successDescription: 'Dashboard',
  })
  .input(type({ dashboardId: type('string') }))
  .output(DashboardResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDashboardsDashboardId = os
  .route({
    method: 'PUT',
    path: '/dashboards/{dashboardId}',
    tags: ['Dashboards'],
    summary: 'Update dashboard',
    successDescription: 'Updated',
  })
  .input(
    type({
      dashboardId: type('string'),
      'cssclass?': type('string'),
      'href?': type('string'),
      'id?': type('string'),
      'owner?': type('string'),
      'name?': type('string'),
      'param?': type('string'),
      'shared?': type('boolean'),
      'type?': type('number.integer'),
      'weight?': type('number'),
    }),
  )
  .output(IdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDashboardsDashboardId = os
  .route({
    method: 'DELETE',
    path: '/dashboards/{dashboardId}',
    tags: ['Dashboards'],
    summary: 'Delete dashboard',
    successStatus: 204,
    successDescription: 'Deleted',
  })
  .input(type({ dashboardId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
