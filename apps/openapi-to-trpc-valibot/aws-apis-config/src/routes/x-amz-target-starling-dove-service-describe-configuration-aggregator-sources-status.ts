import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AggregatedSourceStatusTypeListSchema,
  ConfigurationAggregatorNameSchema,
  DescribeConfigurationAggregatorSourcesStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDescribeConfigurationAggregatorSourcesStatusRouter =
  t.router({
    postXAmzTargetStarlingDoveServiceDescribeConfigurationAggregatorSourcesStatus: t.procedure
      .input(
        v.object({
          Limit: v.optional(v.string()),
          NextToken: v.optional(v.string()),
          ConfigurationAggregatorName: v.intersect([
            ConfigurationAggregatorNameSchema,
            v.pipe(v.any(), v.description('The name of the configuration aggregator.')),
          ]),
          UpdateStatus: v.optional(
            v.intersect([
              AggregatedSourceStatusTypeListSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>Filters the status type.</p> <ul> <li> <p>Valid value FAILED indicates errors while moving data.</p> </li> <li> <p>Valid value SUCCEEDED indicates the data was successfully moved.</p> </li> <li> <p>Valid value OUTDATED indicates the data is not the most recent.</p> </li> </ul>',
                ),
              ),
            ]),
          ),
        }),
      )
      .output(DescribeConfigurationAggregatorSourcesStatusResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
