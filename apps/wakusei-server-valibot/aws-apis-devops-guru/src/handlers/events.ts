import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Filters: v.pipe(
        v.partial(
          v.object({
            InsightId: v.intersect([
              InsightIdSchema,
              v.pipe(
                v.any(),
                v.description(
                  ' An ID of an insight that is related to the events you want to filter for. ',
                ),
              ),
            ]),
            EventTimeRange: v.intersect([
              EventTimeRangeSchema,
              v.pipe(
                v.any(),
                v.description(
                  ' A time range during which you want the filtered events to have occurred. ',
                ),
              ),
            ]),
            EventClass: v.intersect([
              EventClassSchema,
              v.pipe(
                v.any(),
                v.description(
                  ' The class of the events you want to filter for, such as an infrastructure change, a deployment, or a schema change. ',
                ),
              ),
            ]),
            EventSource: v.intersect([
              EventSourceSchema,
              v.pipe(
                v.any(),
                v.description(
                  ' The Amazon Web Services source that emitted the events you want to filter for. ',
                ),
              ),
            ]),
            DataSource: v.intersect([
              EventDataSourceSchema,
              v.pipe(
                v.any(),
                v.description(
                  ' The source, <code>AWS_CLOUD_TRAIL</code> or <code>AWS_CODE_DEPLOY</code>, of the events you want returned. ',
                ),
              ),
            ]),
            ResourceCollection: ResourceCollectionSchema,
          }),
        ),
        v.description(
          ' Filters you can use to specify which events are returned when <code>ListEvents</code> is called. ',
        ),
      ),
      AccountId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^\d{12}$/), v.codePoints(12)),
          v.description('The ID of the Amazon Web Services account. '),
        ),
      ),
    }),
  )
  .output(ListEventsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
