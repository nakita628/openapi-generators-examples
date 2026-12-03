import { os } from '@orpc/server'
import { type } from 'arktype'
import { AppRunnerResourceArnSchema, DescribeCustomDomainsResponseSchema } from '../components'

export const postXAmzTargetAppRunnerDescribeCustomDomains = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AppRunner.DescribeCustomDomains',
    description:
      'Return a description of custom domain names that are associated with an App Runner service.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      ServiceArn: type(AppRunnerResourceArnSchema).and(
        type('unknown').describe(
          'The Amazon Resource Name (ARN) of the App Runner service that you want associated custom domain names to be described for.',
        ),
      ),
    }),
  )
  .output(DescribeCustomDomainsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
