import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      CatalogId: z
        .intersection(
          CatalogIdStringSchema,
          z
            .any()
            .meta({
              description:
                'The ID of the Data Catalog where the tables reside. If none is provided, the Amazon Web Services account ID is used by default.',
            }),
        )
        .exactOptional(),
      DatabaseName: z.intersection(
        NameStringSchema,
        z
          .any()
          .meta({
            description:
              'The database in the catalog whose tables to list. For Hive compatibility, this name is entirely lowercase.',
          }),
      ),
      Expression: z
        .intersection(
          FilterStringSchema,
          z
            .any()
            .meta({
              description:
                'A regular expression pattern. If present, only those tables whose names match the pattern are returned.',
            }),
        )
        .exactOptional(),
      TransactionId: z
        .intersection(
          TransactionIdStringSchema,
          z.any().meta({ description: 'The transaction ID at which to read the table contents.' }),
        )
        .exactOptional(),
      QueryAsOfTime: z
        .intersection(
          TimestampSchema,
          z
            .any()
            .meta({
              description:
                'The time as of when to read the table contents. If not set, the most recent transaction commit time will be used. Cannot be specified along with <code>TransactionId</code>.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(GetTablesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
