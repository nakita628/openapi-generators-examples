import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SystemObjectSchema } from '../components'

const t = initTRPC.create()

export const TravelTimesRouter = t.router({
  getTravelTimesCompareOverlayZMapcenterMapCenterLatMapCenterLonPinlocationPinLatPinLonDimensionsWidthHeight:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            z: Schema.Number.check(Schema.isInt32()),
            pinLat: Schema.Number,
            pinLon: Schema.Number,
            mapCenterLat: Schema.Number,
            mapCenterLon: Schema.Number,
            scenarioTitle: Schema.String,
            timeOfDayId: Schema.String,
            modeId: Schema.String,
            width: Schema.Number.check(Schema.isInt32()),
            height: Schema.Number.check(Schema.isInt32()),
            direction: Schema.Literals(['Average', 'From', 'To']),
            travelTimeInterval: Schema.Number.check(Schema.isInt32()),
            compareType: Schema.String,
            compareValue: Schema.String,
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(SystemObjectSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTravelTimesOverlayZMapcenterMapCenterLatMapCenterLonPinlocationPinLatPinLonDimensionsWidthHeight:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            z: Schema.Number.check(Schema.isInt32()),
            pinLat: Schema.Number,
            pinLon: Schema.Number,
            mapCenterLat: Schema.Number,
            mapCenterLon: Schema.Number,
            scenarioTitle: Schema.String,
            timeOfDayId: Schema.String,
            modeId: Schema.String,
            width: Schema.Number.check(Schema.isInt32()),
            height: Schema.Number.check(Schema.isInt32()),
            direction: Schema.Literals(['Average', 'From', 'To']),
            travelTimeInterval: Schema.Number.check(Schema.isInt32()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(SystemObjectSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
