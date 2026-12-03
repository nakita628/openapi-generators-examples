import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SystemObjectSchema } from '../components'

const t = initTRPC.create()

export const TravelTimesRouter = t.router({
  getTravelTimesCompareOverlayZMapcenterMapCenterLatMapCenterLonPinlocationPinLatPinLonDimensionsWidthHeight:
    t.procedure
      .input(
        v.object({
          z: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          pinLat: v.number(),
          pinLon: v.number(),
          mapCenterLat: v.number(),
          mapCenterLon: v.number(),
          scenarioTitle: v.string(),
          timeOfDayId: v.string(),
          modeId: v.string(),
          width: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          height: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          direction: v.picklist(['Average', 'From', 'To']),
          travelTimeInterval: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          compareType: v.string(),
          compareValue: v.string(),
        }),
      )
      .output(SystemObjectSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTravelTimesOverlayZMapcenterMapCenterLatMapCenterLonPinlocationPinLatPinLonDimensionsWidthHeight:
    t.procedure
      .input(
        v.object({
          z: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          pinLat: v.number(),
          pinLon: v.number(),
          mapCenterLat: v.number(),
          mapCenterLon: v.number(),
          scenarioTitle: v.string(),
          timeOfDayId: v.string(),
          modeId: v.string(),
          width: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          height: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          direction: v.picklist(['Average', 'From', 'To']),
          travelTimeInterval: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      )
      .output(SystemObjectSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
