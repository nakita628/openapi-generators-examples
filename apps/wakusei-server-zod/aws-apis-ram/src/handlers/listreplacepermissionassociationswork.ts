import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      workIds: z
        .array(StringSchema)
        .meta({
          description:
            'A list of IDs. These values come from the <code>id</code>field of the <code>replacePermissionAssociationsWork</code>structure returned by the <a>ReplacePermissionAssociations</a> operation. ',
        })
        .exactOptional(),
      status: z
        .enum(['IN_PROGRESS', 'COMPLETED', 'FAILED'])
        .meta({
          description:
            'Specifies that you want to see only the details about requests with a status that matches this value.',
        })
        .exactOptional(),
    }),
  )
  .output(ListReplacePermissionAssociationsWorkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
