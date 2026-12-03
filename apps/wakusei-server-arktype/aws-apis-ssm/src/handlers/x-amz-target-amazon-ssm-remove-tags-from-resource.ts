import { os } from '@orpc/server'
import {
  RemoveTagsFromResourceRequestSchema,
  RemoveTagsFromResourceResultSchema,
} from '../components'

export const postXAmzTargetAmazonSSMRemoveTagsFromResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.RemoveTagsFromResource',
    description: 'Removes tag keys from the specified resource.',
    successDescription: 'Success',
  })
  .input(RemoveTagsFromResourceRequestSchema)
  .output(RemoveTagsFromResourceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
