import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  EndpointNameContainsSchema,
  EndpointSortKeySchema,
  EndpointStatusSchema,
  ListEndpointsOutputSchema,
  OrderKeySchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListEndpointsRouter = t.router({
  postXAmzTargetSageMakerListEndpoints: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          SortBy: v.intersect([
            EndpointSortKeySchema,
            v.pipe(
              v.any(),
              v.description('Sorts the list of results. The default is <code>CreationTime</code>.'),
            ),
          ]),
          SortOrder: v.intersect([
            OrderKeySchema,
            v.pipe(
              v.any(),
              v.description('The sort order for results. The default is <code>Descending</code>.'),
            ),
          ]),
          NameContains: v.intersect([
            EndpointNameContainsSchema,
            v.pipe(
              v.any(),
              v.description(
                'A string in endpoint names. This filter returns only endpoints whose name contains the specified string.',
              ),
            ),
          ]),
          CreationTimeBefore: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only endpoints that were created before the specified time (timestamp).',
              ),
            ),
          ]),
          CreationTimeAfter: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only endpoints with a creation time greater than or equal to the specified time (timestamp).',
              ),
            ),
          ]),
          LastModifiedTimeBefore: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                ' A filter that returns only endpoints that were modified before the specified timestamp. ',
              ),
            ),
          ]),
          LastModifiedTimeAfter: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                ' A filter that returns only endpoints that were modified after the specified timestamp. ',
              ),
            ),
          ]),
          StatusEquals: v.intersect([
            EndpointStatusSchema,
            v.pipe(
              v.any(),
              v.description(' A filter that returns only endpoints with the specified status.'),
            ),
          ]),
        }),
      ),
    )
    .output(ListEndpointsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
