import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListDataCatalogsOutputSchema } from '../components'

export const postXAmzTargetAmazonAthenaListDataCatalogs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.ListDataCatalogs',
    description:
      '<p>Lists the data catalogs in the current Amazon Web Services account.</p> <note> <p>In the Athena console, data catalogs are listed as "data sources" on the <b>Data sources</b> page under the <b>Data source name</b> column.</p> </note>',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListDataCatalogsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
