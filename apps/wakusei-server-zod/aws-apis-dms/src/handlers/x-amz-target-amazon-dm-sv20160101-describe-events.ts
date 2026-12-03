import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxRecords: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      SourceIdentifier: z
        .intersection(
          StringSchema,
          z.any().meta({ description: ' The identifier of an event source.' }),
        )
        .exactOptional(),
      SourceType: z
        .intersection(
          SourceTypeSchema,
          z
            .any()
            .meta({
              description:
                '<p>The type of DMS resource that generates events.</p> <p>Valid values: replication-instance | replication-task</p>',
            }),
        )
        .exactOptional(),
      StartTime: z
        .intersection(
          TStampSchema,
          z.any().meta({ description: 'The start time for the events to be listed.' }),
        )
        .exactOptional(),
      EndTime: z
        .intersection(
          TStampSchema,
          z.any().meta({ description: 'The end time for the events to be listed.' }),
        )
        .exactOptional(),
      Duration: z
        .intersection(
          IntegerOptionalSchema,
          z.any().meta({ description: 'The duration of the events to be listed.' }),
        )
        .exactOptional(),
      EventCategories: z
        .intersection(
          EventCategoriesListSchema,
          z
            .any()
            .meta({
              description: "A list of event categories for the source type that you've chosen.",
            }),
        )
        .exactOptional(),
      Filters: z
        .intersection(
          FilterListSchema,
          z
            .any()
            .meta({
              description:
                'Filters applied to events. The only valid filter is <code>replication-instance-id</code>.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeEventsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
