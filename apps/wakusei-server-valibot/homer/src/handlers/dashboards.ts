import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      'page[limit]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
      ),
      'page[cursor]': v.optional(v.string()),
      sort: v.optional(v.string()),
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
  .input(v.object({ dashboardId: v.string() }))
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
    v.object({
      dashboardId: v.string(),
      cssclass: v.optional(v.string()),
      href: v.optional(v.string()),
      id: v.optional(v.string()),
      owner: v.optional(v.string()),
      name: v.optional(v.string()),
      param: v.optional(v.string()),
      shared: v.optional(v.boolean()),
      type: v.optional(v.pipe(v.number(), v.integer())),
      weight: v.optional(v.number()),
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
  .input(v.object({ dashboardId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
