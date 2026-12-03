import { os } from '@orpc/server'
import { CondensedProjectDataSchema } from '../components'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    tags: ['Projects'],
    summary: 'Get metadata about the current project',
    description: 'Returns project data for the API key.',
    successDescription: 'Project data',
  })
  .output(CondensedProjectDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
