import { os } from '@orpc/server'
import { CapabilitiesSchema } from '../components'

export const getCapabilities = os
  .route({
    method: 'GET',
    path: '/capabilities',
    tags: ['server'],
    summary: 'List implemented capability modules',
    description:
      'The capability modules this server implements. Any valid grant may read it, whatever its scopes.',
    successDescription: 'Implemented modules.',
  })
  .output(CapabilitiesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
