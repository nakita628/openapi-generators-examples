import { os } from '@orpc/server'
import { UpdateDataSourceInputSchema, UpdateDataSourceOutputSchema } from '../components'

export const postXAmzTargetAmazonML20141212UpdateDataSource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonML_20141212.UpdateDataSource',
    description:
      '<p>Updates the <code>DataSourceName</code> of a <code>DataSource</code>.</p> <p>You can use the <code>GetDataSource</code> operation to view the contents of the updated data element.</p>',
    successDescription: 'Success',
  })
  .input(UpdateDataSourceInputSchema)
  .output(UpdateDataSourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
