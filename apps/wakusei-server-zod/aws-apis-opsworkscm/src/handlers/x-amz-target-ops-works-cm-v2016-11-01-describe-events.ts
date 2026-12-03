import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeEventsResponseSchema, ServerNameSchema } from '../components'

export const postXAmzTargetOpsWorksCMV20161101DescribeEvents = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeEvents',
    description:
      '<p> Describes events for a specified server. Results are ordered by time, with newest events first. </p> <p> This operation is synchronous. </p> <p> A <code>ResourceNotFoundException</code> is thrown when the server does not exist. A <code>ValidationException</code> is raised when parameters of the request are not valid. </p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ServerName: z.intersection(
        ServerNameSchema,
        z.any().meta({ description: 'The name of the server for which you want to view events.' }),
      ),
    }),
  )
  .output(DescribeEventsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
