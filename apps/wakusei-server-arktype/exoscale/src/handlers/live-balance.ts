import { os } from '@orpc/server'
import { LiveBalanceSchema } from '../components'

export const getLiveBalance = os
  .route({
    method: 'GET',
    path: '/live-balance',
    tags: ['organization'],
    summary: '[BETA] Retrieve the live-balance',
    description: '[BETA] Returns the live-balance of the current organization.',
    successDescription: '200',
  })
  .output(LiveBalanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
