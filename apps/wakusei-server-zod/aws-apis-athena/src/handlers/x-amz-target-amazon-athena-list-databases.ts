import { os } from '@orpc/server'
import * as z from 'zod'
import { CatalogNameStringSchema, ListDatabasesOutputSchema } from '../components'

export const postXAmzTargetAmazonAthenaListDatabases = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.ListDatabases',
    description: 'Lists the databases in the specified data catalog.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      CatalogName: z.intersection(
        CatalogNameStringSchema,
        z
          .any()
          .meta({
            description: 'The name of the data catalog that contains the databases to return.',
          }),
      ),
    }),
  )
  .output(ListDatabasesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
