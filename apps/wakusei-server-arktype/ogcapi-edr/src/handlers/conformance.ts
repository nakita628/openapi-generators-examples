import { os } from '@orpc/server'
import { type } from 'arktype'

export const getConformance = os
  .route({
    method: 'GET',
    path: '/conformance',
    tags: ['Capabilities'],
    summary: 'Information about standards that this API conforms to',
    description:
      'List all requirements classes specified in a standard that the server conforms to',
    successDescription: 'URIs of all requirements classes supported by the server',
  })
  .output(type({ conformsTo: 'string[]' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
