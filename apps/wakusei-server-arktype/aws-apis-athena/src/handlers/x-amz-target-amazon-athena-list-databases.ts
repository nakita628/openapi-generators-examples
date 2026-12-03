import { os } from '@orpc/server'
import { type } from 'arktype'
import { CatalogNameStringSchema, ListDatabasesOutputSchema } from '../components'

export const postXAmzTargetAmazonAthenaListDatabases = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.ListDatabases',
    description: 'Lists the databases in the specified data catalog.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      CatalogName: type(CatalogNameStringSchema).and(
        type('unknown').describe(
          'The name of the data catalog that contains the databases to return.',
        ),
      ),
    }),
  )
  .output(ListDatabasesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
