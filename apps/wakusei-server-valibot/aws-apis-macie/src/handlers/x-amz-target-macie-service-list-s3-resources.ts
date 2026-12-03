import { os } from '@orpc/server'
import * as v from 'valibot'
import { AWSAccountIdSchema, ListS3ResourcesResultSchema } from '../components'

export const postXAmzTargetMacieServiceListS3Resources = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MacieService.ListS3Resources',
    description:
      "(Discontinued) Lists all the S3 resources associated with Amazon Macie Classic. If <code>memberAccountId</code> isn't specified, the action lists the S3 resources associated with Macie Classic for the current Macie Classic administrator account. If <code>memberAccountId</code> is specified, the action lists the S3 resources associated with Macie Classic for the specified member account. ",
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      memberAccountId: v.optional(
        v.intersect([
          AWSAccountIdSchema,
          v.pipe(
            v.any(),
            v.description(
              '(Discontinued) The Amazon Macie Classic member account ID whose associated S3 resources you want to list. ',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListS3ResourcesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
