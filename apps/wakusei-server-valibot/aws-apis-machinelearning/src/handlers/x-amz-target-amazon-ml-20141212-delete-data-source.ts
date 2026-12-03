import { os } from '@orpc/server'
import { DeleteDataSourceInputSchema, DeleteDataSourceOutputSchema } from '../components'

export const postXAmzTargetAmazonML20141212DeleteDataSource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonML_20141212.DeleteDataSource',
    description:
      '<p>Assigns the DELETED status to a <code>DataSource</code>, rendering it unusable.</p> <p>After using the <code>DeleteDataSource</code> operation, you can use the <a>GetDataSource</a> operation to verify that the status of the <code>DataSource</code> changed to DELETED.</p> <p> <b>Caution:</b> The results of the <code>DeleteDataSource</code> operation are irreversible.</p>',
    successDescription: 'Success',
  })
  .input(DeleteDataSourceInputSchema)
  .output(DeleteDataSourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
