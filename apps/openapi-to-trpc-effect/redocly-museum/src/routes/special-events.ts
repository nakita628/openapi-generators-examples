import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  EventDatesSchema,
  EventDescriptionSchema,
  EventLocationSchema,
  EventNameSchema,
  EventPriceSchema,
  SpecialEventCollectionSchema,
  SpecialEventSchema,
} from '../components'

const t = initTRPC.create()

export const specialEventsRouter = t.router({
  getSpecialEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-02-23'] }),
          ),
          endDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-04-18'] }),
          ),
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: [2] }),
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(30))
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [15] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpecialEventCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpecialEvents: t.procedure
    .input(Schema.toStandardSchemaV1(SpecialEventSchema))
    .output(Schema.toStandardSchemaV1(SpecialEventSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpecialEventsEventId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['dad4bce8-f5cb-4078-a211-995864315e39'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpecialEventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpecialEventsEventId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['dad4bce8-f5cb-4078-a211-995864315e39'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpecialEventsEventId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['dad4bce8-f5cb-4078-a211-995864315e39'],
          }),
          name: Schema.optionalKey(EventNameSchema),
          location: Schema.optionalKey(EventLocationSchema),
          eventDescription: Schema.optionalKey(EventDescriptionSchema),
          dates: Schema.optionalKey(EventDatesSchema),
          price: Schema.optionalKey(EventPriceSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpecialEventSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
