import { os } from '@orpc/server'
import * as z from 'zod'
import { IndexIdSchema, ListFaqsResponseSchema } from '../components'

export const postXAmzTargetAWSKendraFrontendServiceListFaqs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.ListFaqs',
    description: 'Gets a list of FAQ lists associated with an index.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      IndexId: z.intersection(
        IndexIdSchema,
        z.any().meta({ description: 'The index that contains the FAQ lists.' }),
      ),
    }),
  )
  .output(ListFaqsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
