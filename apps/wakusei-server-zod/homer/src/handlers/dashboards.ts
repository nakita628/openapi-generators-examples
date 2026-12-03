import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      'page[limit]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      'page[cursor]': z.string().exactOptional(),
      sort: z.string().exactOptional(),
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
  .input(z.object({ dashboardId: z.string() }))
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
    z.object({
      dashboardId: z.string(),
      cssclass: z.string().exactOptional(),
      href: z.string().exactOptional(),
      id: z.string().exactOptional(),
      owner: z.string().exactOptional(),
      name: z.string().exactOptional(),
      param: z.string().exactOptional(),
      shared: z.boolean().exactOptional(),
      type: z.int().exactOptional(),
      weight: z.number().exactOptional(),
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
  .input(z.object({ dashboardId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
