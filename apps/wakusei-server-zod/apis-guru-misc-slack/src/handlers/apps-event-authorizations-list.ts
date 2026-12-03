import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const getAppsEventAuthorizationsList = os
  .route({
    method: 'GET',
    path: '/apps.event.authorizations.list',
    tags: ['apps.event.authorizations', 'apps'],
    description:
      'Get a list of authorizations for the given event context. Each authorization represents an app installation that the event is visible to.',
    successDescription: 'Typical success response',
  })
  .input(
    z.object({
      event_context: z.string(),
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
