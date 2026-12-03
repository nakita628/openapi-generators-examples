import { os } from '@orpc/server'
import * as z from 'zod'
import { ListImportsOutputSchema, TableArnSchema } from '../components'

export const postXAmzTargetDynamoDB20120810ListImports = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DynamoDB_20120810.ListImports',
    description: ' Lists completed imports within the past 90 days. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      PageSize: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      TableArn: z
        .intersection(
          TableArnSchema,
          z
            .any()
            .meta({
              description:
                ' The Amazon Resource Name (ARN) associated with the table that was imported to. ',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListImportsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
