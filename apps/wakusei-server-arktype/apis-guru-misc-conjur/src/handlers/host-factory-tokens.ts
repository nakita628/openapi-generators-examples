import { os } from '@orpc/server'
import { type } from 'arktype'

export const postHostFactoryTokens = os
  .route({
    method: 'POST',
    path: '/host_factory_tokens',
    tags: ['host factory'],
    summary: 'Creates one or more host identity tokens.',
    description:
      'Creates one or more tokens which can be used to bootstrap host identity. Responds with a JSON document containing the tokens and their restrictions.\n\nIf the tokens are created with a CIDR restriction, Conjur will only accept them from the whitelisted IP ranges.\n\n##### Permissions required\n#\n`execute` privilege on the Host Factory."\n',
    successDescription: 'Zero or more tokens were created and delivered in the response body',
  })
  .output(type(type({ cidr: 'string[]', expiration: 'string', token: 'string' })).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteHostFactoryTokensToken = os
  .route({
    method: 'DELETE',
    path: '/host_factory_tokens/{token}',
    tags: ['host factory'],
    summary: 'Revokes a token, immediately disabling it.',
    description:
      'Revokes a token, immediately disabling it.\n\n##### Permissions required\n\n`update` privilege on the host factory."\n',
    successStatus: 204,
    successDescription: 'Token was successfully revoked',
  })
  .input(type({ token: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
