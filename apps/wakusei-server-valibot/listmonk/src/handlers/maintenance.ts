import { os } from '@orpc/server'
import * as v from 'valibot'

export const deleteMaintenanceSubscribersType = os
  .route({
    method: 'DELETE',
    path: '/maintenance/subscribers/{type}',
    tags: ['Maintenance'],
    description: 'garbage collects (deletes) orphaned or blocklisted subscribers.',
    successDescription: 'response',
  })
  .input(v.object({ type: v.string() }))
  .output(
    v.partial(v.object({ data: v.partial(v.object({ count: v.pipe(v.number(), v.integer()) })) })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMaintenanceAnalyticsType = os
  .route({
    method: 'DELETE',
    path: '/maintenance/analytics/{type}',
    tags: ['Maintenance'],
    description: 'garbage collects (deletes) campaign analytics.',
    successDescription: 'response',
  })
  .input(v.object({ type: v.string() }))
  .output(v.partial(v.object({ data: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMaintenanceSubscriptionsUnconfirmed = os
  .route({
    method: 'DELETE',
    path: '/maintenance/subscriptions/unconfirmed',
    tags: ['Maintenance'],
    description: 'garbage collects (deletes) orphaned or blocklisted subscribers.',
    successDescription: 'response',
  })
  .output(
    v.partial(v.object({ data: v.partial(v.object({ count: v.pipe(v.number(), v.integer()) })) })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
