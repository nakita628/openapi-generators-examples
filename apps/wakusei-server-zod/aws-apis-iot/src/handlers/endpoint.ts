import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeEndpointResponseSchema } from '../components'

export const getEndpoint = os
  .route({
    method: 'GET',
    path: '/endpoint',
    description:
      '<p>Returns a unique endpoint specific to the Amazon Web Services account making the call.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeEndpoint</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      endpointType: z
        .string()
        .regex(/[\s\S]*/)
        .max(128)
        .exactOptional(),
    }),
  )
  .output(DescribeEndpointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
