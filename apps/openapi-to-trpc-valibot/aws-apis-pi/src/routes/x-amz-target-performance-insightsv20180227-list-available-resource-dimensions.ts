import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DimensionsMetricListSchema,
  ListAvailableResourceDimensionsResponseSchema,
  RequestStringSchema,
  ServiceTypeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPerformanceInsightsv20180227ListAvailableResourceDimensionsRouter = t.router(
  {
    postXAmzTargetPerformanceInsightsv20180227ListAvailableResourceDimensions: t.procedure
      .input(
        v.object({
          MaxResults: v.optional(v.string()),
          NextToken: v.optional(v.string()),
          ServiceType: v.intersect([
            ServiceTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                'The Amazon Web Services service for which Performance Insights returns metrics.',
              ),
            ),
          ]),
          Identifier: v.intersect([
            RequestStringSchema,
            v.pipe(
              v.any(),
              v.description(
                'An immutable identifier for a data source that is unique within an Amazon Web Services Region. Performance Insights gathers metrics from this data source. To use an Amazon RDS DB instance as a data source, specify its <code>DbiResourceId</code> value. For example, specify <code>db-ABCDEFGHIJKLMNOPQRSTU1VWZ</code>. ',
              ),
            ),
          ]),
          Metrics: v.intersect([
            DimensionsMetricListSchema,
            v.pipe(
              v.any(),
              v.description(
                'The types of metrics for which to retrieve dimensions. Valid values include <code>db.load</code>.',
              ),
            ),
          ]),
        }),
      )
      .output(ListAvailableResourceDimensionsResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
