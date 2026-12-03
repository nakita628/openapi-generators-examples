import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AuditEventSchema,
  AuditEventTypesRespSchema,
  AuditRespSchema,
  EventTypesSchema,
} from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_type: Schema.optionalKey(EventTypesSchema),
          date_from: Schema.optionalKey(Schema.String),
          date_to: Schema.optionalKey(Schema.String),
          search_text: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.String),
          size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(30))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuditRespSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsEvents: t.procedure
    .output(Schema.toStandardSchemaV1(AuditEventTypesRespSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AuditEventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
