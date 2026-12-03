import { os } from '@orpc/server'
import * as z from 'zod'
import { ActionIDsSchema, ListSourceServerActionsResponseSchema } from '../components'

export const postListSourceServerActions = os
  .route({
    method: 'POST',
    path: '/ListSourceServerActions',
    description: 'List source server post migration custom actions.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      filters: z
        .object({
          actionIDs: z
            .intersection(
              ActionIDsSchema,
              z
                .any()
                .meta({
                  description:
                    'Action IDs to filter source server post migration custom actions by.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Source server post migration custom action filters.' })
        .exactOptional(),
      sourceServerID: z
        .string()
        .regex(/^s-[0-9a-zA-Z]{17}$/)
        .length(19)
        .meta({ description: 'Source server ID.' }),
    }),
  )
  .output(ListSourceServerActionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
