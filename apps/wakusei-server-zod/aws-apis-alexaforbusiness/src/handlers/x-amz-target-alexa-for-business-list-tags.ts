import { os } from '@orpc/server'
import * as z from 'zod'
import { ArnSchema, ListTagsResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessListTags = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.ListTags',
    description: 'Lists all tags for the specified resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Arn: z.intersection(
        ArnSchema,
        z.any().meta({ description: 'The ARN of the specified resource for which to list tags.' }),
      ),
    }),
  )
  .output(ListTagsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
