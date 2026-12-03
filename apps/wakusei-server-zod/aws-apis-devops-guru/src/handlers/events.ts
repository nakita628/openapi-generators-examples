import { os } from '@orpc/server'
import * as z from 'zod'
import {
  EventClassSchema,
  EventDataSourceSchema,
  EventSourceSchema,
  EventTimeRangeSchema,
  InsightIdSchema,
  ListEventsResponseSchema,
  ResourceCollectionSchema,
} from '../components'

export const postEvents = os
  .route({
    method: 'POST',
    path: '/events',
    description:
      ' Returns a list of the events emitted by the resources that are evaluated by DevOps Guru. You can use filters to specify which events are returned. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Filters: z
        .object({
          InsightId: z
            .intersection(
              InsightIdSchema,
              z
                .any()
                .meta({
                  description:
                    ' An ID of an insight that is related to the events you want to filter for. ',
                }),
            )
            .exactOptional(),
          EventTimeRange: z
            .intersection(
              EventTimeRangeSchema,
              z
                .any()
                .meta({
                  description:
                    ' A time range during which you want the filtered events to have occurred. ',
                }),
            )
            .exactOptional(),
          EventClass: z
            .intersection(
              EventClassSchema,
              z
                .any()
                .meta({
                  description:
                    ' The class of the events you want to filter for, such as an infrastructure change, a deployment, or a schema change. ',
                }),
            )
            .exactOptional(),
          EventSource: z
            .intersection(
              EventSourceSchema,
              z
                .any()
                .meta({
                  description:
                    ' The Amazon Web Services source that emitted the events you want to filter for. ',
                }),
            )
            .exactOptional(),
          DataSource: z
            .intersection(
              EventDataSourceSchema,
              z
                .any()
                .meta({
                  description:
                    ' The source, <code>AWS_CLOUD_TRAIL</code> or <code>AWS_CODE_DEPLOY</code>, of the events you want returned. ',
                }),
            )
            .exactOptional(),
          ResourceCollection: ResourceCollectionSchema.exactOptional(),
        })
        .meta({
          description:
            ' Filters you can use to specify which events are returned when <code>ListEvents</code> is called. ',
        }),
      AccountId: z
        .string()
        .regex(/^\d{12}$/)
        .length(12)
        .meta({ description: 'The ID of the Amazon Web Services account. ' })
        .exactOptional(),
    }),
  )
  .output(ListEventsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
