import { os } from '@orpc/server'
import * as z from 'zod'

export const deleteMaintenanceSubscribersType = os
  .route({
    method: 'DELETE',
    path: '/maintenance/subscribers/{type}',
    tags: ['Maintenance'],
    description: 'garbage collects (deletes) orphaned or blocklisted subscribers.',
    successDescription: 'response',
  })
  .input(z.object({ type: z.string() }))
  .output(z.object({ data: z.object({ count: z.int().exactOptional() }).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMaintenanceAnalyticsType = os
  .route({
    method: 'DELETE',
    path: '/maintenance/analytics/{type}',
    tags: ['Maintenance'],
    description: 'garbage collects (deletes) campaign analytics.',
    successDescription: 'response',
  })
  .input(z.object({ type: z.string() }))
  .output(z.object({ data: z.boolean().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMaintenanceSubscriptionsUnconfirmed = os
  .route({
    method: 'DELETE',
    path: '/maintenance/subscriptions/unconfirmed',
    tags: ['Maintenance'],
    description: 'garbage collects (deletes) orphaned or blocklisted subscribers.',
    successDescription: 'response',
  })
  .output(z.object({ data: z.object({ count: z.int().exactOptional() }).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
