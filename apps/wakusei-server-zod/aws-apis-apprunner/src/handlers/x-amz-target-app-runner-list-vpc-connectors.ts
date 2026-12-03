import { os } from '@orpc/server'
import * as z from 'zod'
import { ListVpcConnectorsResponseSchema } from '../components'

export const postXAmzTargetAppRunnerListVpcConnectors = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AppRunner.ListVpcConnectors',
    description: 'Returns a list of App Runner VPC connectors in your Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListVpcConnectorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
