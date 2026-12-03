import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FacilitySchema } from '../components'

const t = initTRPC.create()

export const facilitiesRouter = t.router({
  getFacilities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: ['id1,id2,id3'] }),
          ),
          capability_media_type: Schema.optionalKey(Schema.String),
          capability_speed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          capability_speed__lt: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          capability_speed__lte: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          capability_speed__gt: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          capability_speed__gte: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          organisation_name: Schema.optionalKey(Schema.String),
          metro_area: Schema.optionalKey(Schema.String),
          metro_area_network: Schema.optionalKey(Schema.String),
          address_country: Schema.optionalKey(Schema.String),
          address_locality: Schema.optionalKey(Schema.String),
          postal_code: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(FacilitySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFacilitiesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(FacilitySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
