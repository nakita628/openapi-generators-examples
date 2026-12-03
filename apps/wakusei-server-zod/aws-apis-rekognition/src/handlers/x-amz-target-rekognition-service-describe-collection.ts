import { os } from '@orpc/server'
import { DescribeCollectionRequestSchema, DescribeCollectionResponseSchema } from '../components'

export const postXAmzTargetRekognitionServiceDescribeCollection = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=RekognitionService.DescribeCollection',
    description:
      '<p>Describes the specified collection. You can use <code>DescribeCollection</code> to get information, such as the number of faces indexed into a collection and the version of the model used by the collection for face detection.</p> <p>For more information, see Describing a Collection in the Amazon Rekognition Developer Guide.</p>',
    successDescription: 'Success',
  })
  .input(DescribeCollectionRequestSchema)
  .output(DescribeCollectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
