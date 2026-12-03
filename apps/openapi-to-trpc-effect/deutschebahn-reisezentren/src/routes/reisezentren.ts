import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TravelCenterListSchema, TravelCenterSchema } from '../components'

const t = initTRPC.create()

export const reisezentrenRouter = t.router({
  getReisezentren: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(TravelCenterListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReisezentrenLocLatLon: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lat: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
          lon: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TravelCenterSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReisezentrenLocLatLonDist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lat: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
          lon: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
          dist: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TravelCenterSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReisezentrenId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
