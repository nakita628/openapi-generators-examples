import { os } from '@orpc/server'
import { DaytonaConfigurationSchema } from '../components'

export const getConfig = os
  .route({
    method: 'GET',
    path: '/config',
    tags: ['config'],
    summary: 'Get config',
    successDescription: 'Daytona configuration',
  })
  .output(DaytonaConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
