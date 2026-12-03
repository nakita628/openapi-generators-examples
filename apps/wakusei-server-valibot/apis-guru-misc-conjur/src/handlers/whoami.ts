import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.pipe(
      v.partial(
        v.object({
          account: v.pipe(
            v.string(),
            v.description('The account attribute of the client provided access token.'),
            v.metadata({ examples: ['dev'] }),
          ),
          client_ip: v.pipe(
            v.string(),
            v.description(
              'The request client IP address as determined by Conjur. This same IP address appears in application logs and audit logs.',
            ),
            v.metadata({ examples: ['127.0.0.1'] }),
          ),
          token_issued_at: v.pipe(
            v.string(),
            v.description(
              'The issued timestamp, that is, when the provided access token was created (iat field in the JWT)',
            ),
            v.metadata({ examples: ['2017-08-04T22:27:20+00:00'] }),
          ),
          user_agent: v.pipe(
            v.string(),
            v.description('The incoming request HTTP user agent header.'),
            v.metadata({
              examples: [
                'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_6) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/87.0.4280.88 Safari/537.36',
              ],
            }),
          ),
          username: v.pipe(
            v.string(),
            v.description('The username attribute of the provided access token.'),
            v.metadata({ examples: ['admin'] }),
          ),
        }),
      ),
      v.description('Information about the client making a request'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
