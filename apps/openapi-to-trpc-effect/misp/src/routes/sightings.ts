import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AttributeIdSchema,
  AttributeRestSearchFilterSchema,
  AttributeValueSchema,
  EventIdSchema,
  NullableTimestampSchema,
  SightingIdSchema,
  SightingSchema,
  UUIDSchema,
} from '../components'

const t = initTRPC.create()

export const sightingsRouter = t.router({
  getSightingsIndexEventId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ eventId: Schema.Union([EventIdSchema, UUIDSchema]) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SightingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSightingsAdd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          values: Schema.optionalKey(Schema.Array(AttributeValueSchema)),
          timestamp: Schema.optionalKey(NullableTimestampSchema),
          filters: Schema.optionalKey(AttributeRestSearchFilterSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SightingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSightingsAddAttributeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ attributeId: Schema.Union([AttributeIdSchema, UUIDSchema]) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SightingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSightingsDeleteSightingId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sightingId: SightingIdSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(Schema.Boolean),
          success: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Sighting successfully deleted.'] }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Sighting successfully deleted.'] }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/sightings/delete/1'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
