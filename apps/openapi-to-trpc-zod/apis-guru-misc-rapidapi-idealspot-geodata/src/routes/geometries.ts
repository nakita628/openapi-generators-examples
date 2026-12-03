import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  Describetheregionwithin5minutedriveTimeofageographicpointSchema,
  FetchAdministrativeRegionsusingLatLngSchema,
} from '../components'

const t = initTRPC.create()

export const geometriesRouter = t.router({
  getGeometriesGeometry: t.procedure
    .input(z.object({ 'location[]': z.string() }))
    .output(Describetheregionwithin5minutedriveTimeofageographicpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGeometriesRegionsIntersectingLatitudeLongitude: t.procedure
    .input(z.object({ latitude: z.number(), longitude: z.number() }))
    .output(FetchAdministrativeRegionsusingLatLngSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
