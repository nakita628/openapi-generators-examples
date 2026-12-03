import { os } from '@orpc/server'
import { type } from 'arktype'

export const getAnalyticsPreview = os
  .route({
    method: 'GET',
    path: '/analytics/preview',
    tags: ['Analytics'],
    summary: 'Get Analytics Preview',
    description:
      '**Access:** Admin role required.\n\nGet the analytics report Frigate would send next, without sending it.',
    successDescription: 'Successful Response',
  })
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
