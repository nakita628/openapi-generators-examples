import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  DriverRaceProjectionSchema,
  DriverSchema,
  RaceResultSchema,
  RaceSchema,
  SeriesSchema,
} from './components'

export const contract = {
  getFormatDriverRaceProjectionsRaceid: oc
    .route({
      method: 'GET',
      path: '/{format}/DriverRaceProjections/{raceid}',
      summary: 'Driver Race Projections (Entry List)',
    })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), raceid: z.string() }))
    .output(z.array(DriverRaceProjectionSchema)),
  getFormatDriverDriverid: oc
    .route({ method: 'GET', path: '/{format}/driver/{driverid}', summary: 'Driver Details' })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), driverid: z.string() }))
    .output(DriverSchema),
  getFormatDrivers: oc
    .route({ method: 'GET', path: '/{format}/drivers', summary: 'Drivers' })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
    .output(z.array(DriverSchema)),
  getFormatRaceresultRaceid: oc
    .route({ method: 'GET', path: '/{format}/raceresult/{raceid}', summary: 'Race Results' })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), raceid: z.string() }))
    .output(RaceResultSchema),
  getFormatRacesSeason: oc
    .route({ method: 'GET', path: '/{format}/races/{season}', summary: 'Races / Schedule' })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), season: z.string() }))
    .output(z.array(RaceSchema)),
  getFormatSeries: oc
    .route({ method: 'GET', path: '/{format}/series', summary: 'Series' })
    .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
    .output(z.array(SeriesSchema)),
}
