import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ListOperationsResponseSchema,
  ListOperationsSortAttributeNameSchema,
  OperationStatusListSchema,
  OperationTypeListSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetRoute53DomainsV20140515ListOperations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Domains_v20140515.ListOperations',
    description:
      '<p>Returns information about all of the operations that return an operation ID and that have ever been performed on domains that were registered by the current account. </p> <p>This command runs only in the us-east-1 Region.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxItems: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      SubmittedSince: z
        .intersection(
          TimestampSchema,
          z
            .any()
            .meta({
              description:
                'An optional parameter that lets you get information about all the operations that you submitted after a specified date and time. Specify the date and time in Unix time format and Coordinated Universal time (UTC).',
            }),
        )
        .exactOptional(),
      Status: z
        .intersection(
          OperationStatusListSchema,
          z.any().meta({ description: ' The status of the operations. ' }),
        )
        .exactOptional(),
      Type: z
        .intersection(
          OperationTypeListSchema,
          z.any().meta({ description: ' An arrays of the domains operation types. ' }),
        )
        .exactOptional(),
      SortBy: z
        .intersection(
          ListOperationsSortAttributeNameSchema,
          z.any().meta({ description: ' The sort type for returned values. ' }),
        )
        .exactOptional(),
      SortOrder: z
        .intersection(
          SortOrderSchema,
          z
            .any()
            .meta({
              description: ' The sort order ofr returned values, either ascending or descending. ',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListOperationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
