import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListPreparedStatementsOutputSchema, WorkGroupNameSchema } from '../components'

export const postXAmzTargetAmazonAthenaListPreparedStatements = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.ListPreparedStatements',
    description: 'Lists the prepared statements in the specified workgroup.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      WorkGroup: type(WorkGroupNameSchema).and(
        type('unknown').describe('The workgroup to list the prepared statements for.'),
      ),
    }),
  )
  .output(ListPreparedStatementsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
