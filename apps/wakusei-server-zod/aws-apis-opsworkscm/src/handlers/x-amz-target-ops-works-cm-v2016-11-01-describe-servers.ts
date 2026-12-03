import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeServersResponseSchema, ServerNameSchema } from '../components'

export const postXAmzTargetOpsWorksCMV20161101DescribeServers = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeServers',
    description:
      '<p> Lists all configuration management servers that are identified with your account. Only the stored results from Amazon DynamoDB are returned. AWS OpsWorks CM does not query other services. </p> <p> This operation is synchronous. </p> <p> A <code>ResourceNotFoundException</code> is thrown when the server does not exist. A <code>ValidationException</code> is raised when parameters of the request are not valid. </p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ServerName: z
        .intersection(
          ServerNameSchema,
          z.any().meta({ description: 'Describes the server with the specified ServerName.' }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeServersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
