import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'NextToken?': type('string'),
      'CatalogId?': type(CatalogIdStringSchema).and(
        type('unknown').describe('The catalog ID where the table resides.'),
      ),
      DatabaseName: type(NameStringSchema).and(
        type('unknown').describe(
          'Specifies the name of a database from which you want to retrieve partition indexes.',
        ),
      ),
      TableName: type(NameStringSchema).and(
        type('unknown').describe(
          'Specifies the name of a table for which you want to retrieve the partition indexes.',
        ),
      ),
    }),
  )
  .output(GetPartitionIndexesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
