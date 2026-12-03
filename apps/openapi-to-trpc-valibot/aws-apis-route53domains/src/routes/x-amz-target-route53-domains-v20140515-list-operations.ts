import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          MaxItems: v.string(),
          Marker: v.string(),
          SubmittedSince: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'An optional parameter that lets you get information about all the operations that you submitted after a specified date and time. Specify the date and time in Unix time format and Coordinated Universal time (UTC).',
              ),
            ),
          ]),
          Status: v.intersect([
            OperationStatusListSchema,
            v.pipe(v.any(), v.description(' The status of the operations. ')),
          ]),
          Type: v.intersect([
            OperationTypeListSchema,
            v.pipe(v.any(), v.description(' An arrays of the domains operation types. ')),
          ]),
          SortBy: v.intersect([
            ListOperationsSortAttributeNameSchema,
            v.pipe(v.any(), v.description(' The sort type for returned values. ')),
          ]),
          SortOrder: v.intersect([
            SortOrderSchema,
            v.pipe(
              v.any(),
              v.description(
                ' The sort order ofr returned values, either ascending or descending. ',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListOperationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
