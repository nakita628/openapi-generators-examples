import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateEventRequestSchema,
  CreateEventResponseSchema,
  EventSchema,
  ListEventsResponseSchema,
  RemoveEventResponseSchema,
  SendEventRequestSchema,
  SendEventResponseSchema,
  UpdateEventResponseSchema,
} from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListEventsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEvents: t.procedure
    .input(Schema.toStandardSchemaV1(CreateEventRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateEventResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsSend: t.procedure
    .input(Schema.toStandardSchemaV1(SendEventRequestSchema))
    .output(Schema.toStandardSchemaV1(SendEventResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsIdentifier: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ identifier: Schema.String })))
    .output(Schema.toStandardSchemaV1(EventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventsIdentifier: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ identifier: Schema.String })))
    .output(Schema.toStandardSchemaV1(RemoveEventResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEventsIdentifier: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          identifier: Schema.String,
          schema: Schema.NullOr(Schema.Struct({})).annotate({
            description:
              'A flat key/type map defining the event payload schema. Set to `null` to clear the schema. Supported types are `string`, `number`, `boolean`, and `date`.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateEventResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
