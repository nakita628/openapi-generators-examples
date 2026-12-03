import { os } from '@orpc/server'
import * as z from 'zod'
import { ListDataCatalogsOutputSchema } from '../components'

export const postXAmzTargetAmazonAthenaListDataCatalogs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.ListDataCatalogs',
    description:
      '<p>Lists the data catalogs in the current Amazon Web Services account.</p> <note> <p>In the Athena console, data catalogs are listed as "data sources" on the <b>Data sources</b> page under the <b>Data source name</b> column.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListDataCatalogsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
