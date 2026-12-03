import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  Describetheregionwithin5minutedriveTimeofageographicpointSchema,
  FetchAdministrativeRegionsusingLatLngSchema,
} from '../components'

const t = initTRPC.create()

export const geometriesRouter = t.router({
  getGeometriesGeometry: t.procedure
    .input(v.object({ 'location[]': v.string() }))
    .output(Describetheregionwithin5minutedriveTimeofageographicpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGeometriesRegionsIntersectingLatitudeLongitude: t.procedure
    .input(v.object({ latitude: v.number(), longitude: v.number() }))
    .output(FetchAdministrativeRegionsusingLatLngSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
