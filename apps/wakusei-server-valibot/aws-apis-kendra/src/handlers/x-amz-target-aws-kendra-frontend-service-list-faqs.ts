import { os } from '@orpc/server'
import * as v from 'valibot'
import { IndexIdSchema, ListFaqsResponseSchema } from '../components'

export const postXAmzTargetAWSKendraFrontendServiceListFaqs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.ListFaqs',
    description: 'Gets a list of FAQ lists associated with an index.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      IndexId: v.intersect([
        IndexIdSchema,
        v.pipe(v.any(), v.description('The index that contains the FAQ lists.')),
      ]),
    }),
  )
  .output(ListFaqsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
