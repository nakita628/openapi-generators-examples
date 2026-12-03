import { os } from '@orpc/server'
import * as v from 'valibot'

export const postGroupsDelete = os
  .route({
    method: 'POST',
    path: '/groups.delete',
    tags: ['Groups'],
    summary: 'Delete a group',
    description:
      'Deleting a group will cause all of its members to lose access to any collections the group has previously been added to. This action can’t be undone so please be careful.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
