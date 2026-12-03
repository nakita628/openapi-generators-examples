import { os } from '@orpc/server'
import * as v from 'valibot'
import { GroupSchema } from '../components'

export const postGroupsRemoveUser = os
  .route({
    method: 'POST',
    path: '/groups.remove_user',
    tags: ['Groups'],
    summary: 'Remove a group member',
    description: 'This method allows you to remove a user from the group.',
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
        v.description('Identifier for the group'),
      ),
      userId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifier for the user to remove from the group'),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.partial(v.object({ groups: v.array(GroupSchema) })) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
