import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DeleteInsightResponseSchema,
  DescribeInsightResponseSchema,
  InsightSeveritiesSchema,
  InsightStatusesSchema,
  ListInsightsAnyStatusFilterSchema,
  ListInsightsClosedStatusFilterSchema,
  ListInsightsOngoingStatusFilterSchema,
  ListInsightsResponseSchema,
  ResourceCollectionSchema,
  SearchInsightsResponseSchema,
  ServiceCollectionSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const insightsRouter = t.router({
  getInsightsId: t.procedure
    .input(
      v.object({
        Id: v.pipe(v.string(), v.regex(/^[\w-]*$/), v.minCodePoints(1), v.maxCodePoints(100)),
        AccountId: v.optional(v.pipe(v.string(), v.regex(/^\d{12}$/), v.codePoints(12))),
      }),
    )
    .output(DescribeInsightResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInsightsId: t.procedure
    .input(
      v.object({
        Id: v.pipe(v.string(), v.regex(/^[\w-]*$/), v.minCodePoints(1), v.maxCodePoints(100)),
      }),
    )
    .output(DeleteInsightResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInsights: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        StatusFilter: v.pipe(
          v.partial(
            v.object({
              Ongoing: v.intersect([
                ListInsightsOngoingStatusFilterSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' A <code>ListInsightsAnyStatusFilter</code> that specifies ongoing insights that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
                  ),
                ),
              ]),
              Closed: v.intersect([
                ListInsightsClosedStatusFilterSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' A <code>ListInsightsClosedStatusFilter</code> that specifies closed insights that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
                  ),
                ),
              ]),
              Any: v.intersect([
                ListInsightsAnyStatusFilterSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' A <code>ListInsightsAnyStatusFilter</code> that specifies insights of any status that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            ' A filter used by <code>ListInsights</code> to specify which insights to return. ',
          ),
        ),
      }),
    )
    .output(ListInsightsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInsightsSearch: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        StartTimeRange: v.pipe(
          v.partial(
            v.object({
              FromTime: v.intersect([
                TimestampSchema,
                v.pipe(v.any(), v.description(' The start time of the time range. ')),
              ]),
              ToTime: v.intersect([
                TimestampSchema,
                v.pipe(v.any(), v.description(' The end time of the time range. ')),
              ]),
            }),
          ),
          v.description(
            ' A time range used to specify when the behavior of an insight or anomaly started. ',
          ),
        ),
        Filters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Severities: v.intersect([
                  InsightSeveritiesSchema,
                  v.pipe(
                    v.any(),
                    v.description(' An array of severity values used to search for insights. '),
                  ),
                ]),
                Statuses: v.intersect([
                  InsightStatusesSchema,
                  v.pipe(
                    v.any(),
                    v.description(' An array of status values used to search for insights. '),
                  ),
                ]),
                ResourceCollection: ResourceCollectionSchema,
                ServiceCollection: v.intersect([
                  ServiceCollectionSchema,
                  v.pipe(
                    v.any(),
                    v.description('A collection of the names of Amazon Web Services services.'),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specifies values used to filter responses when searching for insights. You can use a <code>ResourceCollection</code>, <code>ServiceCollection</code>, array of severities, and an array of status values. Each filter type contains one or more values to search for. If you specify multiple filter types, the filter types are joined with an <code>AND</code>, and the request returns only results that match all of the specified filters.',
            ),
          ),
        ),
        Type: v.pipe(
          v.picklist(['REACTIVE', 'PROACTIVE']),
          v.description(
            ' The type of insights you are searching for (<code>REACTIVE</code> or <code>PROACTIVE</code>). ',
          ),
        ),
      }),
    )
    .output(SearchInsightsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
