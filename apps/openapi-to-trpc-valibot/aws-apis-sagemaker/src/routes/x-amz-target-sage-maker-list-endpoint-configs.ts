import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  EndpointConfigNameContainsSchema,
  EndpointConfigSortKeySchema,
  ListEndpointConfigsOutputSchema,
  OrderKeySchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListEndpointConfigsRouter = t.router({
  postXAmzTargetSageMakerListEndpointConfigs: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          SortBy: v.intersect([
            EndpointConfigSortKeySchema,
            v.pipe(
              v.any(),
              v.description(
                'The field to sort results by. The default is <code>CreationTime</code>.',
              ),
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
            EndpointConfigNameContainsSchema,
            v.pipe(
              v.any(),
              v.description(
                'A string in the endpoint configuration name. This filter returns only endpoint configurations whose name contains the specified string. ',
              ),
            ),
          ]),
          CreationTimeBefore: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only endpoint configurations created before the specified time (timestamp).',
              ),
            ),
          ]),
          CreationTimeAfter: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only endpoint configurations with a creation time greater than or equal to the specified time (timestamp).',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListEndpointConfigsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
