import { os } from '@orpc/server'
import {
  RemoveTagsFromResourceInputSchema,
  RemoveTagsFromResourceOutputSchema,
} from '../components'

export const postXAmzTargetStorageGateway20130630RemoveTagsFromResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.RemoveTagsFromResource',
    description:
      'Removes one or more tags from the specified resource. This operation is supported in storage gateways of all types.',
    successDescription: 'Success',
  })
  .input(RemoveTagsFromResourceInputSchema)
  .output(RemoveTagsFromResourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
