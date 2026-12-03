import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      CatalogName: type(CatalogNameStringSchema).and(
        type('unknown').describe(
          'The name of the data catalog for which table metadata should be returned.',
        ),
      ),
      DatabaseName: type(NameStringSchema).and(
        type('unknown').describe(
          'The name of the database for which table metadata should be returned.',
        ),
      ),
      'Expression?': type(ExpressionStringSchema).and(
        type('unknown').describe(
          'A regex filter that pattern-matches table names. If no expression is supplied, metadata for all tables are listed.',
        ),
      ),
    }),
  )
  .output(ListTableMetadataOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
