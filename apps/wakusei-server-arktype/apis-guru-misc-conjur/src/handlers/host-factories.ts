import { os } from '@orpc/server'
import { type } from 'arktype'

export const postHostFactoriesHosts = os
  .route({
    method: 'POST',
    path: '/host_factories/hosts',
    tags: ['host factory'],
    summary: 'Creates a Host using the Host Factory.',
    description:
      'Creates a Host using the Host Factory and returns a JSON description of it.\n\nRequires a host factory token, which can be created using the create tokens API.\nIn practice, this token is usually provided automatically as part of Conjur integration with your\nhost provisioning infrastructure.\n\nNote: If the token was created with a CIDR restriction, you must make this API request from a whitelisted address.\n',
    successStatus: 201,
    successDescription: 'The response body contains the newly-created host',
  })
  .output(
    type({
      annotations: 'string[]',
      api_key: 'string',
      created_at: 'string',
      id: 'string',
      owner: 'string',
      permissions: 'string[]',
    }).describe('Contains information about a created host'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
