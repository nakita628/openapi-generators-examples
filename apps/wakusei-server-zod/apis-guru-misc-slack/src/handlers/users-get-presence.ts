import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ token: z.string(), user: z.string().exactOptional() }))
  .output(
    z
      .looseObject({
        auto_away: z.boolean().exactOptional(),
        connection_count: z.int().exactOptional(),
        last_activity: z.int().exactOptional(),
        manual_away: z.boolean().exactOptional(),
        ok: DefsOkTrueSchema,
        online: z.boolean().exactOptional(),
        presence: z.string(),
      })
      .meta({
        description:
          'Generated from users.getPresence with shasum e7251aec575d8863f9e0eb38663ae9dc26655f65',
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
