import { os } from '@orpc/server'
import {
  GetFaceLivenessSessionResultsRequestSchema,
  GetFaceLivenessSessionResultsResponseSchema,
} from '../components'

export const postXAmzTargetRekognitionServiceGetFaceLivenessSessionResults = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=RekognitionService.GetFaceLivenessSessionResults',
    description:
      '<p>Retrieves the results of a specific Face Liveness session. It requires the <code>sessionId</code> as input, which was created using <code>CreateFaceLivenessSession</code>. Returns the corresponding Face Liveness confidence score, a reference image that includes a face bounding box, and audit images that also contain face bounding boxes. The Face Liveness confidence score ranges from 0 to 100. </p> <p>The number of audit images returned by <code>GetFaceLivenessSessionResults</code> is defined by the <code>AuditImagesLimit</code> paramater when calling <code>CreateFaceLivenessSession</code>. Reference images are always returned when possible.</p>',
    successDescription: 'Success',
  })
  .input(GetFaceLivenessSessionResultsRequestSchema)
  .output(GetFaceLivenessSessionResultsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
