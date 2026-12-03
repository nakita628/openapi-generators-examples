import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DriverRaceProjectionSchema,
  DriverSchema,
  RaceResultSchema,
  RaceSchema,
  SeriesSchema,
} from '../components'

export const getFormatDriverRaceProjectionsRaceid = os
  .route({
    method: 'GET',
    path: '/{format}/DriverRaceProjections/{raceid}',
    summary: 'Driver Race Projections (Entry List)',
  })
  .input(type({ format: type("'xml' | 'json'"), raceid: type('string') }))
  .output(type(DriverRaceProjectionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatDriverDriverid = os
  .route({ method: 'GET', path: '/{format}/driver/{driverid}', summary: 'Driver Details' })
  .input(type({ format: type("'xml' | 'json'"), driverid: type('string') }))
  .output(DriverSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatDrivers = os
  .route({ method: 'GET', path: '/{format}/drivers', summary: 'Drivers' })
  .input(type({ format: type("'xml' | 'json'") }))
  .output(type(DriverSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatRaceresultRaceid = os
  .route({ method: 'GET', path: '/{format}/raceresult/{raceid}', summary: 'Race Results' })
  .input(type({ format: type("'xml' | 'json'"), raceid: type('string') }))
  .output(RaceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatRacesSeason = os
  .route({ method: 'GET', path: '/{format}/races/{season}', summary: 'Races / Schedule' })
  .input(type({ format: type("'xml' | 'json'"), season: type('string') }))
  .output(type(RaceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatSeries = os
  .route({ method: 'GET', path: '/{format}/series', summary: 'Series' })
  .input(type({ format: type("'xml' | 'json'") }))
  .output(type(SeriesSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
