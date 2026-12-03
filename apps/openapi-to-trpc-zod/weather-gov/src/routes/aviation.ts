import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ cwsuId: NWSCenterWeatherServiceUnitIdSchema }))
    .output(OfficeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAviationCwsusCwsuIdCwas: t.procedure
    .input(z.object({ cwsuId: NWSCenterWeatherServiceUnitIdSchema }))
    .output(CenterWeatherAdvisoryCollectionGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAviationCwsusCwsuIdCwasDateSequence: t.procedure
    .input(
      z.object({
        cwsuId: NWSCenterWeatherServiceUnitIdSchema,
        date: DateSchema,
        sequence: z.int().min(100),
      }),
    )
    .output(CenterWeatherAdvisoryGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAviationSigmets: t.procedure
    .input(
      z.object({
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        date: DateSchema.exactOptional(),
        atsu: ATSUIdentifierSchema.exactOptional(),
        sequence: SigmetSequenceNumberSchema.exactOptional(),
      }),
    )
    .output(SigmetCollectionGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAviationSigmetsAtsu: t.procedure
    .input(z.object({ atsu: ATSUIdentifierSchema }))
    .output(SigmetCollectionGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAviationSigmetsAtsuDate: t.procedure
    .input(z.object({ atsu: ATSUIdentifierSchema, date: DateSchema }))
    .output(SigmetCollectionGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAviationSigmetsAtsuDateTime: t.procedure
    .input(z.object({ atsu: ATSUIdentifierSchema, date: DateSchema, time: TimeSchema }))
    .output(SigmetGeoJsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
