import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CatalogIdStringSchema,
  GetPartitionIndexesResponseSchema,
  NameStringSchema,
} from '../components'

export const postXAmzTargetAWSGlueGetPartitionIndexes = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetPartitionIndexes',
    description: 'Retrieves the partition indexes associated with a table.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      NextToken: v.optional(v.string()),
      CatalogId: v.optional(
        v.intersect([
          CatalogIdStringSchema,
          v.pipe(v.any(), v.description('The catalog ID where the table resides.')),
        ]),
      ),
      DatabaseName: v.intersect([
        NameStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the name of a database from which you want to retrieve partition indexes.',
          ),
        ),
      ]),
      TableName: v.intersect([
        NameStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the name of a table for which you want to retrieve the partition indexes.',
          ),
        ),
      ]),
    }),
  )
  .output(GetPartitionIndexesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
