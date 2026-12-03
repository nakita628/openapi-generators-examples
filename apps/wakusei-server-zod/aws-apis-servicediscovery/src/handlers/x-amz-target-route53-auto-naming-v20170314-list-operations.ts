import { os } from '@orpc/server'
import * as z from 'zod'
import { ListOperationsResponseSchema, OperationFiltersSchema } from '../components'

export const postXAmzTargetRoute53AutoNamingV20170314ListOperations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53AutoNaming_v20170314.ListOperations',
    description: 'Lists operations that match the criteria that you specify.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Filters: z
        .intersection(
          OperationFiltersSchema,
          z
            .any()
            .meta({
              description:
                '<p>A complex type that contains specifications for the operations that you want to list, for example, operations that you started between a specified start date and end date.</p> <p>If you specify more than one filter, an operation must match all filters to be returned by <code>ListOperations</code>.</p>',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListOperationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
