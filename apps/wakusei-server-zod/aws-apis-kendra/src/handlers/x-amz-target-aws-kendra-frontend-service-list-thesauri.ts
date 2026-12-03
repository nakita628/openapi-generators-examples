import { os } from '@orpc/server'
import * as z from 'zod'
import { IndexIdSchema, ListThesauriResponseSchema } from '../components'

export const postXAmzTargetAWSKendraFrontendServiceListThesauri = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.ListThesauri',
    description: 'Lists the thesauri for an index.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      IndexId: z.intersection(
        IndexIdSchema,
        z.any().meta({ description: 'The identifier of the index with one or more thesauri.' }),
      ),
    }),
  )
  .output(ListThesauriResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
