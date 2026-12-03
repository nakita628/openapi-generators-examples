import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const getOauthAccess = os
  .route({
    method: 'GET',
    path: '/oauth.access',
    tags: ['oauth'],
    description: 'Exchanges a temporary OAuth verifier code for an access token.',
    successDescription: 'Successful user token negotiation for a single scope',
  })
  .input(
    z.object({
      client_id: z.string().exactOptional(),
      client_secret: z.string().exactOptional(),
      code: z.string().exactOptional(),
      redirect_uri: z.string().exactOptional(),
      single_channel: z.stringbool().exactOptional(),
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
