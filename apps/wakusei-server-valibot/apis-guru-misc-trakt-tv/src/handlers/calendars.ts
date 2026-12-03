import { os } from '@orpc/server'
import * as v from 'valibot'

export const getCalendarsAllDvdStartDateDays = os
  .route({
    method: 'GET',
    path: '/calendars/all/dvd/{start_date}/{days}',
    tags: ['Calendars'],
    summary: 'Get DVD releases',
    description:
      '#### &#10024; Extended Info &#127898; Filters\n\nReturns all movies with a DVD release date during the time period specified.',
  })
  .input(
    v.object({
      start_date: v.string(),
      days: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCalendarsAllMoviesStartDateDays = os
  .route({
    method: 'GET',
    path: '/calendars/all/movies/{start_date}/{days}',
    tags: ['Calendars'],
    summary: 'Get movies',
    description:
      '#### &#10024; Extended Info &#127898; Filters\n\nReturns all movies with a release date during the time period specified.',
  })
  .input(
    v.object({
      start_date: v.string(),
      days: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCalendarsAllShowsNewStartDateDays = os
  .route({
    method: 'GET',
    path: '/calendars/all/shows/new/{start_date}/{days}',
    tags: ['Calendars'],
    summary: 'Get new shows',
    description:
      '#### &#10024; Extended Info &#127898; Filters\n\nReturns all new show premieres (season 1, episode 1) airing during the time period specified.',
  })
  .input(
    v.object({
      start_date: v.string(),
      days: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCalendarsAllShowsPremieresStartDateDays = os
  .route({
    method: 'GET',
    path: '/calendars/all/shows/premieres/{start_date}/{days}',
    tags: ['Calendars'],
    summary: 'Get season premieres',
    description:
      '#### &#10024; Extended Info &#127898; Filters\n\nReturns all show premieres (any season, episode 1) airing during the time period specified.',
  })
  .input(
    v.object({
      start_date: v.string(),
      days: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCalendarsAllShowsStartDateDays = os
  .route({
    method: 'GET',
    path: '/calendars/all/shows/{start_date}/{days}',
    tags: ['Calendars'],
    summary: 'Get shows',
    description:
      '#### &#10024; Extended Info &#127898; Filters\n\nReturns all shows airing during the time period specified.',
  })
  .input(
    v.object({
      start_date: v.string(),
      days: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCalendarsMyDvdStartDateDays = os
  .route({
    method: 'GET',
    path: '/calendars/my/dvd/{start_date}/{days}',
    tags: ['Calendars'],
    summary: 'Get DVD releases',
    description:
      '#### &#128274; OAuth Required &#10024; Extended Info &#127898; Filters\n\nReturns all movies with a DVD release date during the time period specified.',
  })
  .input(
    v.object({
      start_date: v.string(),
      days: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCalendarsMyMoviesStartDateDays = os
  .route({
    method: 'GET',
    path: '/calendars/my/movies/{start_date}/{days}',
    tags: ['Calendars'],
    summary: 'Get movies',
    description:
      '#### &#128274; OAuth Required &#10024; Extended Info &#127898; Filters\n\nReturns all movies with a release date during the time period specified.',
  })
  .input(
    v.object({
      start_date: v.string(),
      days: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCalendarsMyShowsNewStartDateDays = os
  .route({
    method: 'GET',
    path: '/calendars/my/shows/new/{start_date}/{days}',
    tags: ['Calendars'],
    summary: 'Get new shows',
    description:
      '#### &#128274; OAuth Required &#10024; Extended Info &#127898; Filters\n\nReturns all new show premieres (season 1, episode 1) airing during the time period specified.',
  })
  .input(
    v.object({
      start_date: v.string(),
      days: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCalendarsMyShowsPremieresStartDateDays = os
  .route({
    method: 'GET',
    path: '/calendars/my/shows/premieres/{start_date}/{days}',
    tags: ['Calendars'],
    summary: 'Get season premieres',
    description:
      '#### &#128274; OAuth Required &#10024; Extended Info &#127898; Filters\n\nReturns all show premieres (any season, episode 1) airing during the time period specified.',
  })
  .input(
    v.object({
      start_date: v.string(),
      days: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCalendarsMyShowsStartDateDays = os
  .route({
    method: 'GET',
    path: '/calendars/my/shows/{start_date}/{days}',
    tags: ['Calendars'],
    summary: 'Get shows',
    description:
      '#### &#128274; OAuth Required &#10024; Extended Info &#127898; Filters\n\nReturns all shows airing during the time period specified.',
  })
  .input(
    v.object({
      start_date: v.string(),
      days: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
