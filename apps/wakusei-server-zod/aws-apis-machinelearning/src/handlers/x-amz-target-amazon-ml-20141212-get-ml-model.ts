import { os } from '@orpc/server'
import { GetMLModelInputSchema, GetMLModelOutputSchema } from '../components'

export const postXAmzTargetAmazonML20141212GetMLModel = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonML_20141212.GetMLModel',
    description:
      '<p>Returns an <code>MLModel</code> that includes detailed metadata, data source information, and the current status of the <code>MLModel</code>.</p> <p> <code>GetMLModel</code> provides results in normal or verbose format. </p>',
    successDescription: 'Success',
  })
  .input(GetMLModelInputSchema)
  .output(GetMLModelOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
