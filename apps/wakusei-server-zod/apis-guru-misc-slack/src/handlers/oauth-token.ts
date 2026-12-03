import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const getOauthToken = os
  .route({
    method: 'GET',
    path: '/oauth.token',
    tags: ['oauth'],
    description: 'Exchanges a temporary OAuth verifier code for a workspace token.',
    successDescription:
      'Success example using a workspace app produces a very different kind of response',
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
