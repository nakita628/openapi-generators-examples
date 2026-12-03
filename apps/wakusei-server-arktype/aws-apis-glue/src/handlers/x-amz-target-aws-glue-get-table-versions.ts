import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CatalogIdStringSchema,
  GetTableVersionsResponseSchema,
  NameStringSchema,
} from '../components'

export const postXAmzTargetAWSGlueGetTableVersions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetTableVersions',
    description:
      'Retrieves a list of strings that identify available versions of a specified table.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'CatalogId?': type(CatalogIdStringSchema).and(
        type('unknown').describe(
          'The ID of the Data Catalog where the tables reside. If none is provided, the Amazon Web Services account ID is used by default.',
        ),
      ),
      DatabaseName: type(NameStringSchema).and(
        type('unknown').describe(
          'The database in the catalog in which the table resides. For Hive compatibility, this name is entirely lowercase.',
        ),
      ),
      TableName: type(NameStringSchema).and(
        type('unknown').describe(
          'The name of the table. For Hive compatibility, this name is entirely lowercase.',
        ),
      ),
    }),
  )
  .output(GetTableVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
