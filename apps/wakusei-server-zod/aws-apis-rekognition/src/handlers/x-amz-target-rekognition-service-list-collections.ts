import { os } from '@orpc/server'
import * as z from 'zod'
import { ListCollectionsResponseSchema } from '../components'

export const postXAmzTargetRekognitionServiceListCollections = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=RekognitionService.ListCollections',
    description:
      '<p>Returns list of collection IDs in your account. If the result is truncated, the response also provides a <code>NextToken</code> that you can use in the subsequent request to fetch the next set of collection IDs.</p> <p>For an example, see Listing collections in the Amazon Rekognition Developer Guide.</p> <p>This operation requires permissions to perform the <code>rekognition:ListCollections</code> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListCollectionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
