import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      resourceArns: type(StringSchema)
        .array()
        .describe(
          'Specifies the <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> of the resources whose policies you want to retrieve.',
        ),
      'principal?': type('string').describe('Specifies the principal.'),
    }),
  )
  .output(GetResourcePoliciesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
