import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  Describetheregionwithin5minutedriveTimeofageographicpointSchema,
  FetchAdministrativeRegionsusingLatLngSchema,
} from '../components'

const t = initTRPC.create()

export const geometriesRouter = t.router({
  getGeometriesGeometry: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'location[]': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(Describetheregionwithin5minutedriveTimeofageographicpointSchema),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGeometriesRegionsIntersectingLatitudeLongitude: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ latitude: Schema.Number, longitude: Schema.Number }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FetchAdministrativeRegionsusingLatLngSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
