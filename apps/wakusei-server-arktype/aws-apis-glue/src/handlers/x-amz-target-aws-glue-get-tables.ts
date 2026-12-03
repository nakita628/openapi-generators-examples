import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CatalogIdStringSchema,
  FilterStringSchema,
  GetTablesResponseSchema,
  NameStringSchema,
  TimestampSchema,
  TransactionIdStringSchema,
} from '../components'

export const postXAmzTargetAWSGlueGetTables = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetTables',
    description:
      'Retrieves the definitions of some or all of the tables in a given <code>Database</code>.',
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
          'The database in the catalog whose tables to list. For Hive compatibility, this name is entirely lowercase.',
        ),
      ),
      'Expression?': type(FilterStringSchema).and(
        type('unknown').describe(
          'A regular expression pattern. If present, only those tables whose names match the pattern are returned.',
        ),
      ),
      'TransactionId?': type(TransactionIdStringSchema).and(
        type('unknown').describe('The transaction ID at which to read the table contents.'),
      ),
      'QueryAsOfTime?': type(TimestampSchema).and(
        type('unknown').describe(
          'The time as of when to read the table contents. If not set, the most recent transaction commit time will be used. Cannot be specified along with <code>TransactionId</code>.',
        ),
      ),
    }),
  )
  .output(GetTablesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
