import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetResourcePoliciesResponseSchema, StringSchema } from '../components'

export const postGetresourcepolicies = os
  .route({
    method: 'POST',
    path: '/getresourcepolicies',
    description:
      'Retrieves the resource policies for the specified resources that you own and have shared.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      resourceArns: v.pipe(
        v.array(StringSchema),
        v.description(
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resources whose policies you want to retrieve.',
        ),
      ),
      principal: v.optional(v.pipe(v.string(), v.description('Specifies the principal.'))),
    }),
  )
  .output(GetResourcePoliciesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
