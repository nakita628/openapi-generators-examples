import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PointGeoJsonSchema } from '../components'

const t = initTRPC.create()

export const pointsRouter = t.router({
  getPointsLatitudeLongitude: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          latitude: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(-90),
            Schema.isLessThanOrEqualTo(90),
            Schema.isMultipleOf(0.0001),
          ),
          longitude: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(-180),
            Schema.isLessThanOrEqualTo(180),
            Schema.isMultipleOf(0.0001),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PointGeoJsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPointsLatitudeLongitudeRadio: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          latitude: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(-90),
            Schema.isLessThanOrEqualTo(90),
            Schema.isMultipleOf(0.0001),
          ),
          longitude: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(-180),
            Schema.isLessThanOrEqualTo(180),
            Schema.isMultipleOf(0.0001),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPointsLatitudeLongitudeStations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          latitude: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(-90),
            Schema.isLessThanOrEqualTo(90),
            Schema.isMultipleOf(0.0001),
          ),
          longitude: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(-180),
            Schema.isLessThanOrEqualTo(180),
            Schema.isMultipleOf(0.0001),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
