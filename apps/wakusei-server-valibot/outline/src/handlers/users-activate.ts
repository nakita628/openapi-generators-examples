import { os } from '@orpc/server'
import * as v from 'valibot'
import { PolicySchema, UserSchema } from '../components'

export const postUsersActivate = os
  .route({
    method: 'POST',
    path: '/users.activate',
    tags: ['Users'],
    summary: 'Activate a user',
    description:
      'Activating a previously suspended user allows them to signin again. Users that are activated will cause billing totals to be re-calculated in the hosted version.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier for the user.'),
      ),
    }),
  )
  .output(v.partial(v.object({ data: UserSchema, policies: v.array(PolicySchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
