import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), raceid: z.string() }))
  .output(z.array(DriverRaceProjectionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatDriverDriverid = os
  .route({ method: 'GET', path: '/{format}/driver/{driverid}', summary: 'Driver Details' })
  .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), driverid: z.string() }))
  .output(DriverSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatDrivers = os
  .route({ method: 'GET', path: '/{format}/drivers', summary: 'Drivers' })
  .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
  .output(z.array(DriverSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatRaceresultRaceid = os
  .route({ method: 'GET', path: '/{format}/raceresult/{raceid}', summary: 'Race Results' })
  .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), raceid: z.string() }))
  .output(RaceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatRacesSeason = os
  .route({ method: 'GET', path: '/{format}/races/{season}', summary: 'Races / Schedule' })
  .input(z.object({ format: z.enum(['xml', 'json']).default('xml'), season: z.string() }))
  .output(z.array(RaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatSeries = os
  .route({ method: 'GET', path: '/{format}/series', summary: 'Series' })
  .input(z.object({ format: z.enum(['xml', 'json']).default('xml') }))
  .output(z.array(SeriesSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
