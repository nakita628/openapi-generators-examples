import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), raceid: v.string() }))
  .output(v.array(DriverRaceProjectionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatDriverDriverid = os
  .route({ method: 'GET', path: '/{format}/driver/{driverid}', summary: 'Driver Details' })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), driverid: v.string() }))
  .output(DriverSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatDrivers = os
  .route({ method: 'GET', path: '/{format}/drivers', summary: 'Drivers' })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
  .output(v.array(DriverSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatRaceresultRaceid = os
  .route({ method: 'GET', path: '/{format}/raceresult/{raceid}', summary: 'Race Results' })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), raceid: v.string() }))
  .output(RaceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatRacesSeason = os
  .route({ method: 'GET', path: '/{format}/races/{season}', summary: 'Races / Schedule' })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), season: v.string() }))
  .output(v.array(RaceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFormatSeries = os
  .route({ method: 'GET', path: '/{format}/series', summary: 'Series' })
  .input(v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') }))
  .output(v.array(SeriesSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
