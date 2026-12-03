import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      workIds: v.optional(
        v.pipe(
          v.array(StringSchema),
          v.description(
            'A list of IDs. These values come from the <code>id</code>field of the <code>replacePermissionAssociationsWork</code>structure returned by the <a>ReplacePermissionAssociations</a> operation. ',
          ),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.picklist(['IN_PROGRESS', 'COMPLETED', 'FAILED']),
          v.description(
            'Specifies that you want to see only the details about requests with a status that matches this value.',
          ),
        ),
      ),
    }),
  )
  .output(ListReplacePermissionAssociationsWorkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
