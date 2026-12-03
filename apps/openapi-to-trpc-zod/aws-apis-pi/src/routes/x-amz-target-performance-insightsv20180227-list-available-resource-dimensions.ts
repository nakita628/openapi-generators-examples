import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
        z.object({
          MaxResults: z.string().exactOptional(),
          NextToken: z.string().exactOptional(),
          ServiceType: z.intersection(
            ServiceTypeSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon Web Services service for which Performance Insights returns metrics.',
              }),
          ),
          Identifier: z.intersection(
            RequestStringSchema,
            z
              .any()
              .meta({
                description:
                  'An immutable identifier for a data source that is unique within an Amazon Web Services Region. Performance Insights gathers metrics from this data source. To use an Amazon RDS DB instance as a data source, specify its <code>DbiResourceId</code> value. For example, specify <code>db-ABCDEFGHIJKLMNOPQRSTU1VWZ</code>. ',
              }),
          ),
          Metrics: z.intersection(
            DimensionsMetricListSchema,
            z
              .any()
              .meta({
                description:
                  'The types of metrics for which to retrieve dimensions. Valid values include <code>db.load</code>.',
              }),
          ),
        }),
      )
      .output(ListAvailableResourceDimensionsResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
