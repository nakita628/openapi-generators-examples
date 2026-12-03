import { os } from '@orpc/server'
import { type } from 'arktype'

export const deleteMaintenanceSubscribersType = os
  .route({
    method: 'DELETE',
    path: '/maintenance/subscribers/{type}',
    tags: ['Maintenance'],
    description: 'garbage collects (deletes) orphaned or blocklisted subscribers.',
    successDescription: 'response',
  })
  .input(type({ type: type('string') }))
  .output(type({ 'data?': type({ 'count?': 'number.integer' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMaintenanceAnalyticsType = os
  .route({
    method: 'DELETE',
    path: '/maintenance/analytics/{type}',
    tags: ['Maintenance'],
    description: 'garbage collects (deletes) campaign analytics.',
    successDescription: 'response',
  })
  .input(type({ type: type('string') }))
  .output(type({ 'data?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMaintenanceSubscriptionsUnconfirmed = os
  .route({
    method: 'DELETE',
    path: '/maintenance/subscriptions/unconfirmed',
    tags: ['Maintenance'],
    description: 'garbage collects (deletes) orphaned or blocklisted subscribers.',
    successDescription: 'response',
  })
  .output(type({ 'data?': type({ 'count?': 'number.integer' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
