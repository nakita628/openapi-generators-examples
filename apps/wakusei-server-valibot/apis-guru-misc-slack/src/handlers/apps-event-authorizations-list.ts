import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      event_context: v.string(),
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.pipe(
      v.looseObject({ ok: DefsOkTrueSchema }),
      v.description(
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
