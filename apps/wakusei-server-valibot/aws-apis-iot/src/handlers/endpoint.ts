import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      endpointType: v.optional(v.pipe(v.string(), v.regex(/[\s\S]*/), v.maxCodePoints(128))),
    }),
  )
  .output(DescribeEndpointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
