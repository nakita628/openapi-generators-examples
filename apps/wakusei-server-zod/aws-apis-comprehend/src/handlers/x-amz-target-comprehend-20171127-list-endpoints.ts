import { os } from '@orpc/server'
import * as z from 'zod'
import { EndpointFilterSchema, ListEndpointsResponseSchema } from '../components'

export const postXAmzTargetComprehend20171127ListEndpoints = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.ListEndpoints',
    description:
      'Gets a list of all existing endpoints that you\'ve created. For information about endpoints, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/manage-endpoints.html">Managing endpoints</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Filter: z
        .intersection(
          EndpointFilterSchema,
          z
            .any()
            .meta({
              description:
                'Filters the endpoints that are returned. You can filter endpoints on their name, model, status, or the date and time that they were created. You can only set one filter at a time. ',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListEndpointsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
