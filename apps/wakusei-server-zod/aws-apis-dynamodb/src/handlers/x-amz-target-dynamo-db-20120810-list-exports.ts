import { os } from '@orpc/server'
import * as z from 'zod'
import { ListExportsOutputSchema, TableArnSchema } from '../components'

export const postXAmzTargetDynamoDB20120810ListExports = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DynamoDB_20120810.ListExports',
    description: 'Lists completed exports within the past 90 days.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      TableArn: z
        .intersection(
          TableArnSchema,
          z
            .any()
            .meta({
              description: 'The Amazon Resource Name (ARN) associated with the exported table.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListExportsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
