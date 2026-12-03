import { os } from '@orpc/server'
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

export const postXAmzTargetAmazonDMSv20160101DescribeEvents = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeEvents',
    description:
      ' Lists events for a given source identifier and source type. You can also specify a start and end time. For more information on DMS events, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Events.html">Working with Events and Notifications</a> in the <i>Database Migration Service User Guide.</i> ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxRecords: v.optional(v.string()),
      Marker: v.optional(v.string()),
      SourceIdentifier: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description(' The identifier of an event source.')),
        ]),
      ),
      SourceType: v.optional(
        v.intersect([
          SourceTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The type of DMS resource that generates events.</p> <p>Valid values: replication-instance | replication-task</p>',
            ),
          ),
        ]),
      ),
      StartTime: v.optional(
        v.intersect([
          TStampSchema,
          v.pipe(v.any(), v.description('The start time for the events to be listed.')),
        ]),
      ),
      EndTime: v.optional(
        v.intersect([
          TStampSchema,
          v.pipe(v.any(), v.description('The end time for the events to be listed.')),
        ]),
      ),
      Duration: v.optional(
        v.intersect([
          IntegerOptionalSchema,
          v.pipe(v.any(), v.description('The duration of the events to be listed.')),
        ]),
      ),
      EventCategories: v.optional(
        v.intersect([
          EventCategoriesListSchema,
          v.pipe(
            v.any(),
            v.description("A list of event categories for the source type that you've chosen."),
          ),
        ]),
      ),
      Filters: v.optional(
        v.intersect([
          FilterListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Filters applied to events. The only valid filter is <code>replication-instance-id</code>.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeEventsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
