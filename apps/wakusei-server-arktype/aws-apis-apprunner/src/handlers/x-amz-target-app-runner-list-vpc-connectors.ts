import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListVpcConnectorsResponseSchema } from '../components'

export const postXAmzTargetAppRunnerListVpcConnectors = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AppRunner.ListVpcConnectors',
    description: 'Returns a list of App Runner VPC connectors in your Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListVpcConnectorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
