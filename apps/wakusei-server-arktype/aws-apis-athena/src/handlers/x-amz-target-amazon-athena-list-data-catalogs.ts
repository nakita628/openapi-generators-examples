import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListDataCatalogsOutputSchema } from '../components'

export const postXAmzTargetAmazonAthenaListDataCatalogs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.ListDataCatalogs',
    description:
      '<p>Lists the data catalogs in the current Amazon Web Services account.</p> <note> <p>In the Athena console, data catalogs are listed as "data sources" on the <b>Data sources</b> page under the <b>Data source name</b> column.</p> </note>',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListDataCatalogsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
