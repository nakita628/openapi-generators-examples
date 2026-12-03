import { os } from '@orpc/server'
import * as v from 'valibot'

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
  .output(
    v.pipe(
      v.array(v.object({ cidr: v.array(v.string()), expiration: v.string(), token: v.string() })),
      v.metadata({
        examples: [
          [
            {
              cidr: ['127.0.0.1/32', '127.0.0.2/32'],
              expiration: '2017-08-04T22:27:20+00:00',
              token: '281s2ag1g8s7gd2ezf6td3d619b52t9gaak3w8rj0p38124n384sq7x',
            },
            {
              cidr: ['127.0.0.1/32', '127.0.0.2/32'],
              expiration: '2017-08-04T22:27:20+00:00',
              token: '2c0vfj61pmah3efbgpcz2x9vzcy1ycskfkyqy0kgk1fv014880f4',
            },
          ],
        ],
      }),
    ),
  )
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
  .input(
    v.object({
      token: v.pipe(
        v.string(),
        v.metadata({ examples: ['2c0vfj61pmah3efbgpcz2x9vzcy1ycskfkyqy0kgk1fv014880f4'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
