import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      resourceArns: z
        .array(StringSchema)
        .meta({
          description:
            'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resources whose policies you want to retrieve.',
        }),
      principal: z.string().meta({ description: 'Specifies the principal.' }).exactOptional(),
    }),
  )
  .output(GetResourcePoliciesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
