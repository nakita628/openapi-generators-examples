import { os } from '@orpc/server'
import { GetCelebrityInfoRequestSchema, GetCelebrityInfoResponseSchema } from '../components'

export const postXAmzTargetRekognitionServiceGetCelebrityInfo = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=RekognitionService.GetCelebrityInfo',
    description:
      '<p>Gets the name and additional information about a celebrity based on their Amazon Rekognition ID. The additional information is returned as an array of URLs. If there is no additional information about the celebrity, this list is empty.</p> <p>For more information, see Getting information about a celebrity in the Amazon Rekognition Developer Guide.</p> <p>This operation requires permissions to perform the <code>rekognition:GetCelebrityInfo</code> action. </p>',
    successDescription: 'Success',
  })
  .input(GetCelebrityInfoRequestSchema)
  .output(GetCelebrityInfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
