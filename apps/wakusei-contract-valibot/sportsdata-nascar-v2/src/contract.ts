import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), raceid: v.string() }))
    .output(v.array(DriverRaceProjectionSchema)),
  getFormatDriverDriverid: oc
    .route({ method: 'GET', path: '/{format}/driver/{driverid}', summary: 'Driver Details' })
    .input(
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), driverid: v.string() }),
    )
    .output(DriverSchema),
  getFormatDrivers: oc
    .route({ method: 'GET', path: '/{format}/drivers', summary: 'Drivers' })
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
    .output(v.array(DriverSchema)),
  getFormatRaceresultRaceid: oc
    .route({ method: 'GET', path: '/{format}/raceresult/{raceid}', summary: 'Race Results' })
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), raceid: v.string() }))
    .output(RaceResultSchema),
  getFormatRacesSeason: oc
    .route({ method: 'GET', path: '/{format}/races/{season}', summary: 'Races / Schedule' })
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), season: v.string() }))
    .output(v.array(RaceSchema)),
  getFormatSeries: oc
    .route({ method: 'GET', path: '/{format}/series', summary: 'Series' })
    .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
    .output(v.array(SeriesSchema)),
}
