import { os } from '@orpc/server'
import * as v from 'valibot'
import { CatalogNameStringSchema, ListDatabasesOutputSchema } from '../components'

export const postXAmzTargetAmazonAthenaListDatabases = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.ListDatabases',
    description: 'Lists the databases in the specified data catalog.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      CatalogName: v.intersect([
        CatalogNameStringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the data catalog that contains the databases to return.'),
        ),
      ]),
    }),
  )
  .output(ListDatabasesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
