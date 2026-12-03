import { os } from '@orpc/server'
import { DeleteDatasetGroupRequestSchema } from '../components'

export const postXAmzTargetAmazonPersonalizeDeleteDatasetGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.DeleteDatasetGroup',
    description:
      '<p>Deletes a dataset group. Before you delete a dataset group, you must delete the following:</p> <ul> <li> <p>All associated event trackers.</p> </li> <li> <p>All associated solutions.</p> </li> <li> <p>All datasets in the dataset group.</p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(DeleteDatasetGroupRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
