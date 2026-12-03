import { os } from '@orpc/server'
import * as z from 'zod'
import { ListPreparedStatementsOutputSchema, WorkGroupNameSchema } from '../components'

export const postXAmzTargetAmazonAthenaListPreparedStatements = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.ListPreparedStatements',
    description: 'Lists the prepared statements in the specified workgroup.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      WorkGroup: z.intersection(
        WorkGroupNameSchema,
        z.any().meta({ description: 'The workgroup to list the prepared statements for.' }),
      ),
    }),
  )
  .output(ListPreparedStatementsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
