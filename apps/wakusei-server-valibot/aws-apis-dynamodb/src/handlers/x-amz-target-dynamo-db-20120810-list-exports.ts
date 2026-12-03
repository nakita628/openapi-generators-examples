import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListExportsOutputSchema, TableArnSchema } from '../components'

export const postXAmzTargetDynamoDB20120810ListExports = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DynamoDB_20120810.ListExports',
    description: 'Lists completed exports within the past 90 days.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      TableArn: v.optional(
        v.intersect([
          TableArnSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) associated with the exported table.'),
          ),
        ]),
      ),
    }),
  )
  .output(ListExportsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
