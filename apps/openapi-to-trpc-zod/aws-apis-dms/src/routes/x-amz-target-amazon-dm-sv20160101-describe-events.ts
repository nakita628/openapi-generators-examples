import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeEventsRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeEvents: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
