import { os } from '@orpc/server'
import * as v from 'valibot'
import { IndexIdSchema, ListThesauriResponseSchema } from '../components'

export const postXAmzTargetAWSKendraFrontendServiceListThesauri = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.ListThesauri',
    description: 'Lists the thesauri for an index.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      IndexId: v.intersect([
        IndexIdSchema,
        v.pipe(v.any(), v.description('The identifier of the index with one or more thesauri.')),
      ]),
    }),
  )
  .output(ListThesauriResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
