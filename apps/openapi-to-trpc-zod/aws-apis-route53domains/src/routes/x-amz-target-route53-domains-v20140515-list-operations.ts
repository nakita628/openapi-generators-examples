import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListOperationsResponseSchema,
  ListOperationsSortAttributeNameSchema,
  OperationStatusListSchema,
  OperationTypeListSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515ListOperationsRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515ListOperations: t.procedure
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
                description:
                  ' The sort order ofr returned values, either ascending or descending. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListOperationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
