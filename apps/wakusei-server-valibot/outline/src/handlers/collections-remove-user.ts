import { os } from '@orpc/server'
import * as v from 'valibot'

export const postCollectionsRemoveUser = os
  .route({
    method: 'POST',
    path: '/collections.remove_user',
    tags: ['Collections'],
    summary: 'Remove a collection user',
    description: 'This method allows you to remove a user from the specified collection.',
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
        v.description('Identifier for the collection'),
      ),
      userId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifier for the user to remove from the collection'),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
