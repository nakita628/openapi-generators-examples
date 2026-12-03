import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EventResponseSchema } from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource: Schema.String,
          sync: Schema.optionalKey(Schema.String),
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'action',
                'change',
                'change.action',
                'change.added_value',
                'change.field',
                'change.new_value',
                'change.removed_value',
                'created_at',
                'parent',
                'parent.name',
                'resource',
                'resource.name',
                'type',
                'user',
                'user.name',
              ]),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(EventResponseSchema)),
          sync: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A sync token to be used with the next call to the /events endpoint.',
              jsonSchemaExamples: ['de4774f6915eae04714ca93bb2f5ee81'],
            }),
          ),
          has_more: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether there are more events to pull.',
              jsonSchemaExamples: [true],
            }),
          ),
        }).annotate({
          description:
            'The full record for all events that have occurred since the sync token was created.',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
