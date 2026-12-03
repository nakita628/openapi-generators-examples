import { os } from '@orpc/server'
import * as v from 'valibot'
import { ArnSchema, ListTagsResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessListTags = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.ListTags',
    description: 'Lists all tags for the specified resource.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the specified resource for which to list tags.')),
      ]),
    }),
  )
  .output(ListTagsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
