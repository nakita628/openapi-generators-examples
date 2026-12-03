import { os } from '@orpc/server'
import { type } from 'arktype'

export const getApiRegistryUuid = os
  .route({
    method: 'GET',
    path: '/api-registry/{uuid}',
    tags: ['API Registry'],
    summary: 'Retrieve an entry from the API Registry',
    description: "Get an API definition file that's been uploaded to ReadMe.",
    successDescription: 'Successfully retrieved API registry entry.',
  })
  .input(type({ uuid: type('string') }))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
