import { os } from '@orpc/server'
import * as z from 'zod'
import { DateTimeJsonResponseSchema, ListJsonResponseSchema } from '../components'

export const getTimezone = os
  .route({ method: 'GET', path: '/timezone', summary: 'a listing of all timezones.' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTimezoneArea = os
  .route({
    method: 'GET',
    path: '/timezone/{area}',
    summary: 'a listing of all timezones available for that area.',
    successDescription: 'the list of available timezones in JSON format',
  })
  .input(z.object({ area: z.string() }))
  .output(ListJsonResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTimezoneAreaTxt = os
  .route({
    method: 'GET',
    path: '/timezone/{area}.txt',
    summary: 'a listing of all timezones available for that area.',
    successDescription: 'the list of available timezones in plain text',
  })
  .input(z.object({ area: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTimezoneAreaLocation = os
  .route({
    method: 'GET',
    path: '/timezone/{area}/{location}',
    summary: 'request the current time for a timezone.',
    successDescription: 'the current time for the timezone requested in JSON format',
  })
  .input(z.object({ area: z.string(), location: z.string() }))
  .output(DateTimeJsonResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTimezoneAreaLocationTxt = os
  .route({
    method: 'GET',
    path: '/timezone/{area}/{location}.txt',
    summary: 'request the current time for a timezone.',
    successDescription: 'the current time for the timezone requested in plain text',
  })
  .input(z.object({ area: z.string(), location: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTimezoneAreaLocationRegion = os
  .route({
    method: 'GET',
    path: '/timezone/{area}/{location}/{region}',
    summary: 'request the current time for a timezone.',
    successDescription: 'the current time for the timezone requested in JSON format',
  })
  .input(z.object({ area: z.string(), location: z.string(), region: z.string() }))
  .output(DateTimeJsonResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTimezoneAreaLocationRegionTxt = os
  .route({
    method: 'GET',
    path: '/timezone/{area}/{location}/{region}.txt',
    summary: 'request the current time for a timezone.',
    successDescription: 'the current time for the timezone requested in plain text',
  })
  .input(z.object({ area: z.string(), location: z.string(), region: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
