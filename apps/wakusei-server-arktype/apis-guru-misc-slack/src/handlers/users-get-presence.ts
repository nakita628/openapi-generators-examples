import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const getUsersGetPresence = os
  .route({
    method: 'GET',
    path: '/users.getPresence',
    tags: ['users'],
    description: 'Gets user presence information.',
    successDescription:
      'When requesting information for a different user, this method just returns the current presence (either `active` or `away`).',
  })
  .input(type({ token: type('string'), 'user?': type('string') }))
  .output(
    type({
      'auto_away?': 'boolean',
      'connection_count?': 'number.integer',
      'last_activity?': 'number.integer',
      'manual_away?': 'boolean',
      ok: DefsOkTrueSchema,
      'online?': 'boolean',
      presence: 'string',
      '+': 'delete',
    }).describe(
      'Generated from users.getPresence with shasum e7251aec575d8863f9e0eb38663ae9dc26655f65',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
