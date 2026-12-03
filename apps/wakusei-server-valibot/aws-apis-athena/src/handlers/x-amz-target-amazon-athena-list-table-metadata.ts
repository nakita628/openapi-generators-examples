import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      CatalogName: v.intersect([
        CatalogNameStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the data catalog for which table metadata should be returned.',
          ),
        ),
      ]),
      DatabaseName: v.intersect([
        NameStringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the database for which table metadata should be returned.'),
        ),
      ]),
      Expression: v.optional(
        v.intersect([
          ExpressionStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A regex filter that pattern-matches table names. If no expression is supplied, metadata for all tables are listed.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListTableMetadataOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
