import { os } from '@orpc/server'
import { GetDataSourceInputSchema, GetDataSourceOutputSchema } from '../components'

export const postXAmzTargetAmazonML20141212GetDataSource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonML_20141212.GetDataSource',
    description:
      '<p>Returns a <code>DataSource</code> that includes metadata and data file information, as well as the current status of the <code>DataSource</code>.</p> <p> <code>GetDataSource</code> provides results in normal or verbose format. The verbose format adds the schema description and the list of files pointed to by the DataSource to the normal format.</p>',
    successDescription: 'Success',
  })
  .input(GetDataSourceInputSchema)
  .output(GetDataSourceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
