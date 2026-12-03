import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema, ListTimelineEventsOutputSchema } from '../components'

const t = initTRPC.create()

export const listTimelineEventsRouter = t.router({
  postListTimelineEvents: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        filters: v.optional(
          v.pipe(
            v.pipe(v.array(FilterSchema), v.minLength(0), v.maxLength(5)),
            v.description(
              "<p>Filters the timeline events based on the provided conditional values. You can filter timeline events with the following keys:</p> <ul> <li> <p> <code>eventTime</code> </p> </li> <li> <p> <code>eventType</code> </p> </li> </ul> <p>Note the following when deciding how to use Filters:</p> <ul> <li> <p>If you don't specify a Filter, the response includes all timeline events.</p> </li> <li> <p>If you specify more than one filter in a single request, the response returns timeline events that match all filters.</p> </li> <li> <p>If you specify a filter with more than one value, the response returns timeline events that match any of the values provided.</p> </li> </ul>",
            ),
          ),
        ),
        incidentRecordArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
            v.minCodePoints(0),
            v.maxCodePoints(1000),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the incident that includes the timeline event.',
          ),
        ),
        sortBy: v.optional(
          v.pipe(
            v.literal('EVENT_TIME'),
            v.description('Sort timeline events by the specified key value pair.'),
          ),
        ),
        sortOrder: v.optional(
          v.pipe(
            v.picklist(['ASCENDING', 'DESCENDING']),
            v.description(
              'Sorts the order of timeline events by the value specified in the <code>sortBy</code> field.',
            ),
          ),
        ),
      }),
    )
    .output(ListTimelineEventsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
