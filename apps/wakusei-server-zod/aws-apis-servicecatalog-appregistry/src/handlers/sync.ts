import { os } from '@orpc/server'
import * as z from 'zod'
import { SyncResourceResponseSchema } from '../components'

export const postSyncResourceTypeResource = os
  .route({
    method: 'POST',
    path: '/sync/{resourceType}/{resource}',
    description:
      "<p>Syncs the resource with current AppRegistry records.</p> <p>Specifically, the resource’s AppRegistry system tags sync with its associated application. We remove the resource's AppRegistry system tags if it does not associate with the application. The caller must have permissions to read and update the resource.</p>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      resourceType: z.enum(['CFN_STACK', 'RESOURCE_TAG_VALUE']),
      resource: z.string().regex(/\S+/).min(1).max(256),
    }),
  )
  .output(SyncResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
