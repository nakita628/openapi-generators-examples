import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      catalog: z
        .string()
        .regex(/^[a-zA-Z]+$/)
        .min(1)
        .max(64),
      changeSetId: z
        .string()
        .regex(/^[\w\-]+$/)
        .min(1)
        .max(255),
    }),
  )
  .output(CancelChangeSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
