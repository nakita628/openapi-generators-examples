import { os } from '@orpc/server'
import { ApiResponseSchema } from '../components'

export const getStopscans = os
  .route({
    method: 'GET',
    path: '/stopscans',
    tags: ['patrowl-engine'],
    summary: 'Stop all scans',
    description: 'Stop all current scans.',
    successDescription: 'successful operation',
  })
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
