import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const cargoRouter = t.router({
  getCargoGetRouteOriginDestinationFromDateProductCode: t.procedure
    .input(
      z.object({
        origin: z.string(),
        destination: z.string(),
        fromDate: z.string(),
        productCode: z.enum([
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
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCargoShipmentTrackingAWBPrefixAWBNumber: t.procedure
    .input(z.object({ aWBPrefix: z.string(), aWBNumber: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
