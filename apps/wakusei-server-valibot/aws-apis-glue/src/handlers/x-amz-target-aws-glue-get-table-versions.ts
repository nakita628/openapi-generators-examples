import { os } from '@orpc/server'
import * as v from 'valibot'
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
            'The database in the catalog in which the table resides. For Hive compatibility, this name is entirely lowercase.',
          ),
        ),
      ]),
      TableName: v.intersect([
        NameStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the table. For Hive compatibility, this name is entirely lowercase.',
          ),
        ),
      ]),
    }),
  )
  .output(GetTableVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
