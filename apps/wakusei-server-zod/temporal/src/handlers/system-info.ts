import { os } from '@orpc/server'
import { GetSystemInfoResponseSchema } from '../components'

export const getSystemInfo = os
  .route({
    method: 'GET',
    path: '/system-info',
    tags: ['WorkflowService'],
    description: 'GetSystemInfo returns information about the system.',
  })
  .output(GetSystemInfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
