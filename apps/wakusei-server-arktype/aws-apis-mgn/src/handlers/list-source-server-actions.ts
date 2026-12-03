import { os } from '@orpc/server'
import { type } from 'arktype'
import { ActionIDsSchema, ListSourceServerActionsResponseSchema } from '../components'

export const postListSourceServerActions = os
  .route({
    method: 'POST',
    path: '/ListSourceServerActions',
    description: 'List source server post migration custom actions.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'filters?': type({
        'actionIDs?': type(ActionIDsSchema).and(
          type('unknown').describe(
            'Action IDs to filter source server post migration custom actions by.',
          ),
        ),
      }).describe('Source server post migration custom action filters.'),
      sourceServerID: type('string')
        .and(/^s-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
        .describe('Source server ID.'),
    }),
  )
  .output(ListSourceServerActionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
