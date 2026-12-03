import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const cargoRouter = t.router({
  getCargoGetRouteOriginDestinationFromDateProductCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          origin: Schema.String,
          destination: Schema.String,
          fromDate: Schema.String,
          productCode: Schema.Literals([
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
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCargoShipmentTrackingAWBPrefixAWBNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ aWBPrefix: Schema.String, aWBNumber: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
