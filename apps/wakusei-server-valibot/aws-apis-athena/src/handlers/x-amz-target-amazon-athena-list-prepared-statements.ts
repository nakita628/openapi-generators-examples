import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListPreparedStatementsOutputSchema, WorkGroupNameSchema } from '../components'

export const postXAmzTargetAmazonAthenaListPreparedStatements = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.ListPreparedStatements',
    description: 'Lists the prepared statements in the specified workgroup.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      WorkGroup: v.intersect([
        WorkGroupNameSchema,
        v.pipe(v.any(), v.description('The workgroup to list the prepared statements for.')),
      ]),
    }),
  )
  .output(ListPreparedStatementsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
