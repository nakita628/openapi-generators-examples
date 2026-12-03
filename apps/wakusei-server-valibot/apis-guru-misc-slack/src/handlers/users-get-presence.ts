import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ token: v.string(), user: v.optional(v.string()) }))
  .output(
    v.pipe(
      v.looseObject({
        auto_away: v.optional(v.boolean()),
        connection_count: v.optional(v.pipe(v.number(), v.integer())),
        last_activity: v.optional(v.pipe(v.number(), v.integer())),
        manual_away: v.optional(v.boolean()),
        ok: DefsOkTrueSchema,
        online: v.optional(v.boolean()),
        presence: v.string(),
      }),
      v.description(
        'Generated from users.getPresence with shasum e7251aec575d8863f9e0eb38663ae9dc26655f65',
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
