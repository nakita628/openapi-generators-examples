import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const getOauthV2Access = os
  .route({
    method: 'GET',
    path: '/oauth.v2.access',
    tags: ['oauth.v2', 'oauth'],
    description: 'Exchanges a temporary OAuth verifier code for an access token.',
    successDescription: 'Successful token request with scopes for both a bot user and a user token',
  })
  .input(
    z.object({
      client_id: z.string().exactOptional(),
      client_secret: z.string().exactOptional(),
      code: z.string(),
      redirect_uri: z.string().exactOptional(),
    }),
  )
  .output(
    z
      .looseObject({ ok: DefsOkTrueSchema })
      .meta({
        description:
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
