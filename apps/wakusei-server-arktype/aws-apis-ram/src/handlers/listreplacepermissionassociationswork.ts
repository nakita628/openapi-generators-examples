import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListReplacePermissionAssociationsWorkResponseSchema, StringSchema } from '../components'

export const postListreplacepermissionassociationswork = os
  .route({
    method: 'POST',
    path: '/listreplacepermissionassociationswork',
    description:
      'Retrieves the current status of the asynchronous tasks performed by RAM when you perform the <a>ReplacePermissionAssociationsWork</a> operation.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'workIds?': type(StringSchema)
        .array()
        .describe(
          'A list of IDs. These values come from the <code>id</code>field of the <code>replacePermissionAssociationsWork</code>structure returned by the <a>ReplacePermissionAssociations</a> operation. ',
        ),
      'status?': type("'IN_PROGRESS' | 'COMPLETED' | 'FAILED'").describe(
        'Specifies that you want to see only the details about requests with a status that matches this value.',
      ),
    }),
  )
  .output(ListReplacePermissionAssociationsWorkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
