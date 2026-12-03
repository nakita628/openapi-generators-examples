import { os } from '@orpc/server'
import { SummarySchema } from '../components'

export const getSummary = os
  .route({ method: 'GET', path: '/summary', tags: ['all'], successDescription: 'getSummary' })
  .output(SummarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
