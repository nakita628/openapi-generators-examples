import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { EventIncludeSchema, EventListSchema, EventSchema } from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jurisdiction: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter by jurisdiction name or ID.' }),
          ),
          deleted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Return events marked as deleted?',
          }),
          before: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Limit results to those starting before a given datetime.',
            }),
          ),
          after: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Limit results to those starting before a given datetime.',
            }),
          ),
          require_bills: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Limit results to events with associated bills.' }),
          include: Schema.Array(EventIncludeSchema)
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({ description: 'Additional includes for the Event response.' }),
          apikey: Schema.optionalKey(Schema.String),
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_id: Schema.String,
          include: Schema.Array(EventIncludeSchema)
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({ description: 'Additional includes for the Event response.' }),
          apikey: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
