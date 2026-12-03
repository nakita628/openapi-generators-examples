import { os } from '@orpc/server'
import { UtcTimeResponseSchema } from '../components'

export const getGetUtcTime = os
  .route({
    method: 'GET',
    path: '/GetUtcTime',
    tags: ['TimeSync'],
    summary: 'Gets the current UTC time.',
    successDescription: 'Time returned.',
  })
  .output(UtcTimeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
