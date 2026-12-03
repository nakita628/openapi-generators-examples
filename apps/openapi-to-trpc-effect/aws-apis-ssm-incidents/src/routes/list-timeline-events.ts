import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FilterSchema, ListTimelineEventsOutputSchema } from '../components'

const t = initTRPC.create()

export const listTimelineEventsRouter = t.router({
  postListTimelineEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(
            Schema.Array(FilterSchema)
              .check(Schema.isMinLength(0), Schema.isMaxLength(5))
              .annotate({
                description:
                  "<p>Filters the timeline events based on the provided conditional values. You can filter timeline events with the following keys:</p> <ul> <li> <p> <code>eventTime</code> </p> </li> <li> <p> <code>eventType</code> </p> </li> </ul> <p>Note the following when deciding how to use Filters:</p> <ul> <li> <p>If you don't specify a Filter, the response includes all timeline events.</p> </li> <li> <p>If you specify more than one filter in a single request, the response returns timeline events that match all filters.</p> </li> <li> <p>If you specify a filter with more than one value, the response returns timeline events that match any of the values provided.</p> </li> </ul>",
              }),
          ),
          incidentRecordArn: Schema.String.check(
            Schema.isPattern(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 1000, {
              expected: 'a string of at most 1000 characters',
            }),
          ).annotate({
            description:
              'The Amazon Resource Name (ARN) of the incident that includes the timeline event.',
          }),
          sortBy: Schema.optionalKey(
            Schema.Literal('EVENT_TIME').annotate({
              description: 'Sort timeline events by the specified key value pair.',
            }),
          ),
          sortOrder: Schema.optionalKey(
            Schema.Literals(['ASCENDING', 'DESCENDING']).annotate({
              description:
                'Sorts the order of timeline events by the value specified in the <code>sortBy</code> field.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListTimelineEventsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
