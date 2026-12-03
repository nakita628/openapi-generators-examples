import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeRuntimeVersionsResponseSchema } from '../components'

export const postRuntimeVersions = os
  .route({
    method: 'POST',
    path: '/runtime-versions',
    description:
      'Returns a list of Synthetics canary runtime versions. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Library.html"> Canary Runtime Versions</a>.',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(DescribeRuntimeVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
