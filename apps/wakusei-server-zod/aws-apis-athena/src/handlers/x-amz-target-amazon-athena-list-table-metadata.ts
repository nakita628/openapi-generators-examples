import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CatalogNameStringSchema,
  ExpressionStringSchema,
  ListTableMetadataOutputSchema,
  NameStringSchema,
} from '../components'

export const postXAmzTargetAmazonAthenaListTableMetadata = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.ListTableMetadata',
    description: 'Lists the metadata for the tables in the specified data catalog database.',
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
            description:
              'The name of the data catalog for which table metadata should be returned.',
          }),
      ),
      DatabaseName: z.intersection(
        NameStringSchema,
        z
          .any()
          .meta({
            description: 'The name of the database for which table metadata should be returned.',
          }),
      ),
      Expression: z
        .intersection(
          ExpressionStringSchema,
          z
            .any()
            .meta({
              description:
                'A regex filter that pattern-matches table names. If no expression is supplied, metadata for all tables are listed.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListTableMetadataOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
