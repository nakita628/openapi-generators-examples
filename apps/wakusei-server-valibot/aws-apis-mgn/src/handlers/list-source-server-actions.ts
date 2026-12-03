import { os } from '@orpc/server'
import * as v from 'valibot'
import { ActionIDsSchema, ListSourceServerActionsResponseSchema } from '../components'

export const postListSourceServerActions = os
  .route({
    method: 'POST',
    path: '/ListSourceServerActions',
    description: 'List source server post migration custom actions.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      filters: v.optional(
        v.pipe(
          v.partial(
            v.object({
              actionIDs: v.intersect([
                ActionIDsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Action IDs to filter source server post migration custom actions by.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Source server post migration custom action filters.'),
        ),
      ),
      sourceServerID: v.pipe(
        v.pipe(v.string(), v.regex(/^s-[0-9a-zA-Z]{17}$/), v.codePoints(19)),
        v.description('Source server ID.'),
      ),
    }),
  )
  .output(ListSourceServerActionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
