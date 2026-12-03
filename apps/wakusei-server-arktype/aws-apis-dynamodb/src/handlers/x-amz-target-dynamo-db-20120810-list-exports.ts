import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListExportsOutputSchema, TableArnSchema } from '../components'

export const postXAmzTargetDynamoDB20120810ListExports = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DynamoDB_20120810.ListExports',
    description: 'Lists completed exports within the past 90 days.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'TableArn?': type(TableArnSchema).and(
        type('unknown').describe(
          'The Amazon Resource Name (ARN) associated with the exported table.',
        ),
      ),
    }),
  )
  .output(ListExportsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
