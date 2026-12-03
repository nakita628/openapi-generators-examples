import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListImportsOutputSchema, TableArnSchema } from '../components'

export const postXAmzTargetDynamoDB20120810ListImports = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DynamoDB_20120810.ListImports',
    description: ' Lists completed imports within the past 90 days. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      PageSize: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      TableArn: v.optional(
        v.intersect([
          TableArnSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The Amazon Resource Name (ARN) associated with the table that was imported to. ',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListImportsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
