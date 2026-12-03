import { os } from '@orpc/server'
import { DeleteMLModelInputSchema, DeleteMLModelOutputSchema } from '../components'

export const postXAmzTargetAmazonML20141212DeleteMLModel = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonML_20141212.DeleteMLModel',
    description:
      '<p>Assigns the <code>DELETED</code> status to an <code>MLModel</code>, rendering it unusable.</p> <p>After using the <code>DeleteMLModel</code> operation, you can use the <code>GetMLModel</code> operation to verify that the status of the <code>MLModel</code> changed to DELETED.</p> <p> <b>Caution:</b> The result of the <code>DeleteMLModel</code> operation is irreversible.</p>',
    successDescription: 'Success',
  })
  .input(DeleteMLModelInputSchema)
  .output(DeleteMLModelOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
