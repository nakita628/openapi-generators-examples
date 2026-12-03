import { os } from '@orpc/server'
import { type } from 'arktype'

export const postAuthorize = os
  .route({
    method: 'POST',
    path: '/authorize',
    summary: 'Get a JWT from login + password + API key',
    successDescription: 'Authentication succeeded',
  })
  .input(type({ login: 'string', password: 'string', apikey: 'string' }))
  .output(
    type({
      token: 'string',
      teampass_version: type('string')
        .and(/^\d+\.\d+\.\d+\.\d+$/)
        .describe(
          'Complete TeamPass server release version returned in the response body, outside the JWT.',
        ),
      teampass_version_major: type('string')
        .and(/^\d+\.\d+\.\d+$/)
        .describe(
          'Base TeamPass server version (major.minor.patch) returned in the response body.',
        ),
      teampass_version_minor: type('string')
        .and(/^\d+$/)
        .describe('Final TeamPass release revision component returned in the response body.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
