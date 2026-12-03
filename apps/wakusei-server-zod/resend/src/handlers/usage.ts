import { os } from '@orpc/server'
import { GetUsageResponseSuccessSchema } from '../components'

export const getUsage = os
  .route({
    method: 'GET',
    path: '/usage',
    tags: ['Usage'],
    summary: 'Retrieve account usage',
    description: "Retrieve your account's current usage and plan limits.",
  })
  .output(GetUsageResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
