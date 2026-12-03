import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
    .input(type({ format: type("'xml' | 'json'"), raceid: type('string') }))
    .output(type(DriverRaceProjectionSchema).array()),
  getFormatDriverDriverid: oc
    .route({ method: 'GET', path: '/{format}/driver/{driverid}', summary: 'Driver Details' })
    .input(type({ format: type("'xml' | 'json'"), driverid: type('string') }))
    .output(DriverSchema),
  getFormatDrivers: oc
    .route({ method: 'GET', path: '/{format}/drivers', summary: 'Drivers' })
    .input(type({ format: type("'xml' | 'json'") }))
    .output(type(DriverSchema).array()),
  getFormatRaceresultRaceid: oc
    .route({ method: 'GET', path: '/{format}/raceresult/{raceid}', summary: 'Race Results' })
    .input(type({ format: type("'xml' | 'json'"), raceid: type('string') }))
    .output(RaceResultSchema),
  getFormatRacesSeason: oc
    .route({ method: 'GET', path: '/{format}/races/{season}', summary: 'Races / Schedule' })
    .input(type({ format: type("'xml' | 'json'"), season: type('string') }))
    .output(type(RaceSchema).array()),
  getFormatSeries: oc
    .route({ method: 'GET', path: '/{format}/series', summary: 'Series' })
    .input(type({ format: type("'xml' | 'json'") }))
    .output(type(SeriesSchema).array()),
}
