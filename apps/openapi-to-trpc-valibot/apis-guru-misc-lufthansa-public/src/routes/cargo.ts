import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const cargoRouter = t.router({
  getCargoGetRouteOriginDestinationFromDateProductCode: t.procedure
    .input(
      v.object({
        origin: v.string(),
        destination: v.string(),
        fromDate: v.string(),
        productCode: v.picklist([
          'FAN',
          'FCO',
          'FCP',
          'FDG',
          'FTF',
          'FUN',
          'FWN',
          'YCO',
          'YCP',
          'YDG',
          'YNB',
          'YNZ',
          'YTF',
          'YUN',
          'ZXB',
          'ZXF',
          'ZXR',
        ]),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCargoShipmentTrackingAWBPrefixAWBNumber: t.procedure
    .input(v.object({ aWBPrefix: v.string(), aWBNumber: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
