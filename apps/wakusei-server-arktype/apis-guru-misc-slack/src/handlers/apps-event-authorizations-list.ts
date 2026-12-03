import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      event_context: type('string'),
      'cursor?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
