import { os } from '@orpc/server'
import { type } from 'arktype'

export const getWhoami = os
  .route({
    method: 'GET',
    path: '/whoami',
    tags: ['status'],
    summary: 'Provides information about the client making an API request.',
    description:
      'WhoAmI provides information about the client making an API request.\nIt can be used to help troubleshoot configuration by verifying authentication\nand the client IP address for audit and network access restrictions.\nFor more information, see Host Attributes.\n',
    successDescription: 'Details about the client making the request',
  })
  .output(
    type({
      'account?': type('string').describe(
        'The account attribute of the client provided access token.',
      ),
      'client_ip?': type('string').describe(
        'The request client IP address as determined by Conjur. This same IP address appears in application logs and audit logs.',
      ),
      'token_issued_at?': type('string').describe(
        'The issued timestamp, that is, when the provided access token was created (iat field in the JWT)',
      ),
      'user_agent?': type('string').describe('The incoming request HTTP user agent header.'),
      'username?': type('string').describe('The username attribute of the provided access token.'),
    }).describe('Information about the client making a request'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
