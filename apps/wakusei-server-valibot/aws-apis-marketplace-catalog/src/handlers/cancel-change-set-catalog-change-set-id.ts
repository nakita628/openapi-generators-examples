import { os } from '@orpc/server'
import * as v from 'valibot'
import { CancelChangeSetResponseSchema } from '../components'

export const patchCancelChangeSetCatalogChangeSetId = os
  .route({
    method: 'PATCH',
    path: '/CancelChangeSet#catalog&changeSetId',
    description:
      'Used to cancel an open change request. Must be sent before the status of the request changes to <code>APPLYING</code>, the final stage of completing your change request. You can describe a change during the 60-day request history retention period for API calls.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      catalog: v.pipe(v.string(), v.regex(/^[a-zA-Z]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
      changeSetId: v.pipe(
        v.string(),
        v.regex(/^[\w\-]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(255),
      ),
    }),
  )
  .output(CancelChangeSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
