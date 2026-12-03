import { os } from '@orpc/server'
import * as v from 'valibot'

export const postAuthorizeToken = os
  .route({
    method: 'POST',
    path: '/authorizeToken',
    summary: 'Get a JWT from a Personal Access Token (OAuth2/SSO users)',
    successDescription: 'Authentication succeeded',
  })
  .input(v.object({ login: v.string(), token: v.pipe(v.string(), v.regex(/^[a-f0-9]{64}$/)) }))
  .output(
    v.object({
      token: v.string(),
      teampass_version: v.pipe(
        v.pipe(v.string(), v.regex(/^\d+\.\d+\.\d+\.\d+$/)),
        v.description(
          'Complete TeamPass server release version returned in the response body, outside the JWT.',
        ),
        v.metadata({ examples: ['3.2.1.2'] }),
      ),
      teampass_version_major: v.pipe(
        v.pipe(v.string(), v.regex(/^\d+\.\d+\.\d+$/)),
        v.description(
          'Base TeamPass server version (major.minor.patch) returned in the response body.',
        ),
        v.metadata({ examples: ['3.2.1'] }),
      ),
      teampass_version_minor: v.pipe(
        v.pipe(v.string(), v.regex(/^\d+$/)),
        v.description('Final TeamPass release revision component returned in the response body.'),
        v.metadata({ examples: ['2'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
