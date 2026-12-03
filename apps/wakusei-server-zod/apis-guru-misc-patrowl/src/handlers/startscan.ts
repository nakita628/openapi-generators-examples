import { os } from '@orpc/server'
import { ApiResponseSchema, ScanDefinitionSchema } from '../components'

export const postStartscan = os
  .route({
    method: 'POST',
    path: '/startscan',
    tags: ['patrowl-engine'],
    summary: 'Start a new scan',
    description: 'Start a new scan.',
    successDescription: 'successful operation',
  })
  .input(ScanDefinitionSchema)
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
