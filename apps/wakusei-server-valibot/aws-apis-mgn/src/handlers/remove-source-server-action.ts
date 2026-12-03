import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      actionID: v.pipe(
        v.pipe(v.string(), v.regex(/[0-9a-zA-Z]$/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('Source server post migration custom action ID to remove.'),
      ),
      sourceServerID: v.pipe(
        v.pipe(v.string(), v.regex(/^s-[0-9a-zA-Z]{17}$/), v.codePoints(19)),
        v.description('Source server ID of the post migration custom action to remove.'),
      ),
    }),
  )
  .output(RemoveSourceServerActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
