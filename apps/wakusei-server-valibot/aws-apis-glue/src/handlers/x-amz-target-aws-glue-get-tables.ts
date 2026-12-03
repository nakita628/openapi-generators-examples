import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      CatalogId: v.optional(
        v.intersect([
          CatalogIdStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of the Data Catalog where the tables reside. If none is provided, the Amazon Web Services account ID is used by default.',
            ),
          ),
        ]),
      ),
      DatabaseName: v.intersect([
        NameStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The database in the catalog whose tables to list. For Hive compatibility, this name is entirely lowercase.',
          ),
        ),
      ]),
      Expression: v.optional(
        v.intersect([
          FilterStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A regular expression pattern. If present, only those tables whose names match the pattern are returned.',
            ),
          ),
        ]),
      ),
      TransactionId: v.optional(
        v.intersect([
          TransactionIdStringSchema,
          v.pipe(v.any(), v.description('The transaction ID at which to read the table contents.')),
        ]),
      ),
      QueryAsOfTime: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time as of when to read the table contents. If not set, the most recent transaction commit time will be used. Cannot be specified along with <code>TransactionId</code>.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(GetTablesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
