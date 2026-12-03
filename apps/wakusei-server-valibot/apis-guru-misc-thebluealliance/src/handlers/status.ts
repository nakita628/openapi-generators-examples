import { os } from '@orpc/server'
import { APIStatusSchema } from '../components'

export const getStatus = os
  .route({
    method: 'GET',
    path: '/status',
    tags: ['TBA'],
    description: 'Returns API status, and TBA status information.',
    successDescription: 'Successful response',
  })
  .output(APIStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
