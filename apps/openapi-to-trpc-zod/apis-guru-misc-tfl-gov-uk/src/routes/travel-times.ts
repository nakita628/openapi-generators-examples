import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SystemObjectSchema } from '../components'

const t = initTRPC.create()

export const TravelTimesRouter = t.router({
  getTravelTimesCompareOverlayZMapcenterMapCenterLatMapCenterLonPinlocationPinLatPinLonDimensionsWidthHeight:
    t.procedure
      .input(
        z.object({
          z: z.int32(),
          pinLat: z.number(),
          pinLon: z.number(),
          mapCenterLat: z.number(),
          mapCenterLon: z.number(),
          scenarioTitle: z.string(),
          timeOfDayId: z.string(),
          modeId: z.string(),
          width: z.int32(),
          height: z.int32(),
          direction: z.enum(['Average', 'From', 'To']),
          travelTimeInterval: z.int32(),
          compareType: z.string(),
          compareValue: z.string(),
        }),
      )
      .output(SystemObjectSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTravelTimesOverlayZMapcenterMapCenterLatMapCenterLonPinlocationPinLatPinLonDimensionsWidthHeight:
    t.procedure
      .input(
        z.object({
          z: z.int32(),
          pinLat: z.number(),
          pinLon: z.number(),
          mapCenterLat: z.number(),
          mapCenterLon: z.number(),
          scenarioTitle: z.string(),
          timeOfDayId: z.string(),
          modeId: z.string(),
          width: z.int32(),
          height: z.int32(),
          direction: z.enum(['Average', 'From', 'To']),
          travelTimeInterval: z.int32(),
        }),
      )
      .output(SystemObjectSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
