import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      NextToken: z.string().exactOptional(),
      CatalogId: z
        .intersection(
          CatalogIdStringSchema,
          z.any().meta({ description: 'The catalog ID where the table resides.' }),
        )
        .exactOptional(),
      DatabaseName: z.intersection(
        NameStringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the name of a database from which you want to retrieve partition indexes.',
          }),
      ),
      TableName: z.intersection(
        NameStringSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the name of a table for which you want to retrieve the partition indexes.',
          }),
      ),
    }),
  )
  .output(GetPartitionIndexesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
