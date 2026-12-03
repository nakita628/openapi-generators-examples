import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeEventsResponseSchema,
  EventCategoriesListSchema,
  FilterListSchema,
  IntegerOptionalSchema,
  SourceTypeSchema,
  StringSchema,
  TStampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeEventsRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeEvents: t.procedure
    .input(
      v.partial(
        v.object({
          MaxRecords: v.string(),
          Marker: v.string(),
          SourceIdentifier: v.intersect([
            StringSchema,
            v.pipe(v.any(), v.description(' The identifier of an event source.')),
          ]),
          SourceType: v.intersect([
            SourceTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>The type of DMS resource that generates events.</p> <p>Valid values: replication-instance | replication-task</p>',
              ),
            ),
          ]),
          StartTime: v.intersect([
            TStampSchema,
            v.pipe(v.any(), v.description('The start time for the events to be listed.')),
          ]),
          EndTime: v.intersect([
            TStampSchema,
            v.pipe(v.any(), v.description('The end time for the events to be listed.')),
          ]),
          Duration: v.intersect([
            IntegerOptionalSchema,
            v.pipe(v.any(), v.description('The duration of the events to be listed.')),
          ]),
          EventCategories: v.intersect([
            EventCategoriesListSchema,
            v.pipe(
              v.any(),
              v.description("A list of event categories for the source type that you've chosen."),
            ),
          ]),
          Filters: v.intersect([
            FilterListSchema,
            v.pipe(
              v.any(),
              v.description(
                'Filters applied to events. The only valid filter is <code>replication-instance-id</code>.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeEventsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
