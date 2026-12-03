import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxRecords?': type('string'),
      'Marker?': type('string'),
      'SourceIdentifier?': type(StringSchema).and(
        type('unknown').describe(' The identifier of an event source.'),
      ),
      'SourceType?': type(SourceTypeSchema).and(
        type('unknown').describe(
          '<p>The type of DMS resource that generates events.</p> <p>Valid values: replication-instance | replication-task</p>',
        ),
      ),
      'StartTime?': type(TStampSchema).and(
        type('unknown').describe('The start time for the events to be listed.'),
      ),
      'EndTime?': type(TStampSchema).and(
        type('unknown').describe('The end time for the events to be listed.'),
      ),
      'Duration?': type(IntegerOptionalSchema).and(
        type('unknown').describe('The duration of the events to be listed.'),
      ),
      'EventCategories?': type(EventCategoriesListSchema).and(
        type('unknown').describe(
          "A list of event categories for the source type that you've chosen.",
        ),
      ),
      'Filters?': type(FilterListSchema).and(
        type('unknown').describe(
          'Filters applied to events. The only valid filter is <code>replication-instance-id</code>.',
        ),
      ),
    }),
  )
  .output(DescribeEventsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
