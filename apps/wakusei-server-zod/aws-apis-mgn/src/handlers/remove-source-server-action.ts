import { os } from '@orpc/server'
import * as z from 'zod'
import { RemoveSourceServerActionResponseSchema } from '../components'

export const postRemoveSourceServerAction = os
  .route({
    method: 'POST',
    path: '/RemoveSourceServerAction',
    description: 'Remove source server post migration custom action.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      actionID: z
        .string()
        .regex(/[0-9a-zA-Z]$/)
        .min(1)
        .max(64)
        .meta({ description: 'Source server post migration custom action ID to remove.' }),
      sourceServerID: z
        .string()
        .regex(/^s-[0-9a-zA-Z]{17}$/)
        .length(19)
        .meta({ description: 'Source server ID of the post migration custom action to remove.' }),
    }),
  )
  .output(RemoveSourceServerActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
