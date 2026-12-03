import { os } from '@orpc/server'
import * as v from 'valibot'

export const getApiRegistryUuid = os
  .route({
    method: 'GET',
    path: '/api-registry/{uuid}',
    tags: ['API Registry'],
    summary: 'Retrieve an entry from the API Registry',
    description: "Get an API definition file that's been uploaded to ReadMe.",
    successDescription: 'Successfully retrieved API registry entry.',
  })
  .input(v.object({ uuid: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
