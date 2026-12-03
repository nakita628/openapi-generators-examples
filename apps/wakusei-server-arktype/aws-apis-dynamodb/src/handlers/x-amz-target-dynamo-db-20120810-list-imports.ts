import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListImportsOutputSchema, TableArnSchema } from '../components'

export const postXAmzTargetDynamoDB20120810ListImports = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DynamoDB_20120810.ListImports',
    description: ' Lists completed imports within the past 90 days. ',
    successDescription: 'Success',
  })
  .input(
    type({
      'PageSize?': type('string'),
      'NextToken?': type('string'),
      'TableArn?': type(TableArnSchema).and(
        type('unknown').describe(
          ' The Amazon Resource Name (ARN) associated with the table that was imported to. ',
        ),
      ),
    }),
  )
  .output(ListImportsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
