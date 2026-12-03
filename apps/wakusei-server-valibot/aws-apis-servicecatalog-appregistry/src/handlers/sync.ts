import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      resourceType: v.picklist(['CFN_STACK', 'RESOURCE_TAG_VALUE']),
      resource: v.pipe(v.string(), v.regex(/\S+/), v.minCodePoints(1), v.maxCodePoints(256)),
    }),
  )
  .output(SyncResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
