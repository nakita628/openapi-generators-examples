import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  PeopleSearchQueryOrderbySchema,
  PeopleSearchSchema,
  PersonAnimeSchema,
  PersonFullSchema,
  PersonMangaSchema,
  PersonPicturesSchema,
  PersonSchema,
  PersonVoiceActingRolesSchema,
  SearchQuerySortSchema,
} from '../components'

export const getPeopleIdFull = os
  .route({
    method: 'GET',
    path: '/people/{id}/full',
    tags: ['people'],
    successDescription: 'Returns complete character resource data',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'data?': PersonFullSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPeopleId = os
  .route({
    method: 'GET',
    path: '/people/{id}',
    tags: ['people'],
    successDescription: 'Returns pictures related to the entry',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'data?': PersonSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPeopleIdAnime = os
  .route({
    method: 'GET',
    path: '/people/{id}/anime',
    tags: ['people'],
    successDescription: "Returns person's anime staff positions",
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(PersonAnimeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPeopleIdVoices = os
  .route({
    method: 'GET',
    path: '/people/{id}/voices',
    tags: ['people'],
    successDescription: "Returns person's voice acting roles",
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(PersonVoiceActingRolesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPeopleIdManga = os
  .route({
    method: 'GET',
    path: '/people/{id}/manga',
    tags: ['people'],
    successDescription: "Returns person's published manga works",
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(PersonMangaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPeopleIdPictures = os
  .route({
    method: 'GET',
    path: '/people/{id}/pictures',
    tags: ['people'],
    successDescription: 'Returns a list of pictures of the person',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(PersonPicturesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPeople = os
  .route({
    method: 'GET',
    path: '/people',
    tags: ['people'],
    successDescription: 'Returns search results for people',
  })
  .input(
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': type('string'),
      'order_by?': PeopleSearchQueryOrderbySchema,
      'sort?': SearchQuerySortSchema,
      'letter?': type('string'),
    }),
  )
  .output(PeopleSearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
