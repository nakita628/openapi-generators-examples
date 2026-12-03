import { os } from '@orpc/server'
import { ModulesStatusResponseSchema } from '../components'

export const getModules = os
  .route({
    method: 'GET',
    path: '/modules',
    tags: ['System'],
    summary: 'Modules status',
    successDescription: 'Status',
  })
  .output(ModulesStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
