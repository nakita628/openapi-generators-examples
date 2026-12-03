import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ATSUIdentifierSchema,
  CenterWeatherAdvisoryCollectionGeoJsonSchema,
  CenterWeatherAdvisoryGeoJsonSchema,
  DateSchema,
  NWSCenterWeatherServiceUnitIdSchema,
  OfficeSchema,
  SigmetCollectionGeoJsonSchema,
  SigmetGeoJsonSchema,
  SigmetSequenceNumberSchema,
  TimeSchema,
} from '../components'

const t = initTRPC.create()

export const aviationRouter = t.router({
  getAviationCwsusCwsuId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ cwsuId: NWSCenterWeatherServiceUnitIdSchema })),
    )
    .output(Schema.toStandardSchemaV1(OfficeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAviationCwsusCwsuIdCwas: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ cwsuId: NWSCenterWeatherServiceUnitIdSchema })),
    )
    .output(Schema.toStandardSchemaV1(CenterWeatherAdvisoryCollectionGeoJsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAviationCwsusCwsuIdCwasDateSequence: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cwsuId: NWSCenterWeatherServiceUnitIdSchema,
          date: DateSchema,
          sequence: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(100)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CenterWeatherAdvisoryGeoJsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAviationSigmets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          date: Schema.optionalKey(DateSchema),
          atsu: Schema.optionalKey(ATSUIdentifierSchema),
          sequence: Schema.optionalKey(SigmetSequenceNumberSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SigmetCollectionGeoJsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAviationSigmetsAtsu: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ atsu: ATSUIdentifierSchema })))
    .output(Schema.toStandardSchemaV1(SigmetCollectionGeoJsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAviationSigmetsAtsuDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ atsu: ATSUIdentifierSchema, date: DateSchema })),
    )
    .output(Schema.toStandardSchemaV1(SigmetCollectionGeoJsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAviationSigmetsAtsuDateTime: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ atsu: ATSUIdentifierSchema, date: DateSchema, time: TimeSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SigmetGeoJsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
