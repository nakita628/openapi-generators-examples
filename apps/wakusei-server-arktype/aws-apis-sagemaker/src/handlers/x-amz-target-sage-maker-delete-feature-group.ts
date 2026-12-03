import { os } from '@orpc/server'
import { DeleteFeatureGroupRequestSchema } from '../components'

export const postXAmzTargetSageMakerDeleteFeatureGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DeleteFeatureGroup',
    description:
      '<p>Delete the <code>FeatureGroup</code> and any data that was written to the <code>OnlineStore</code> of the <code>FeatureGroup</code>. Data cannot be accessed from the <code>OnlineStore</code> immediately after <code>DeleteFeatureGroup</code> is called. </p> <p>Data written into the <code>OfflineStore</code> will not be deleted. The Amazon Web Services Glue database and tables that are automatically created for your <code>OfflineStore</code> are not deleted. </p>',
    successDescription: 'Success',
  })
  .input(DeleteFeatureGroupRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
