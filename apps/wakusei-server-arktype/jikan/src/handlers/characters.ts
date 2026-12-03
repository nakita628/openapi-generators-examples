import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CharacterAnimeSchema,
  CharacterFullSchema,
  CharacterMangaSchema,
  CharacterPicturesSchema,
  CharacterSchema,
  CharacterVoiceActorsSchema,
  CharactersSearchQueryOrderbySchema,
  CharactersSearchSchema,
  SearchQuerySortSchema,
} from '../components'

export const getCharactersIdFull = os
  .route({
    method: 'GET',
    path: '/characters/{id}/full',
    tags: ['characters'],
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
  .output(type({ 'data?': CharacterFullSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCharactersId = os
  .route({
    method: 'GET',
    path: '/characters/{id}',
    tags: ['characters'],
    successDescription: 'Returns character resource',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'data?': CharacterSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCharactersIdAnime = os
  .route({
    method: 'GET',
    path: '/characters/{id}/anime',
    tags: ['characters'],
    successDescription: 'Returns anime that character is in',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(CharacterAnimeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCharactersIdManga = os
  .route({
    method: 'GET',
    path: '/characters/{id}/manga',
    tags: ['characters'],
    successDescription: 'Returns manga that character is in',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(CharacterMangaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCharactersIdVoices = os
  .route({
    method: 'GET',
    path: '/characters/{id}/voices',
    tags: ['characters'],
    successDescription: "Returns the character's voice actors",
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(CharacterVoiceActorsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCharactersIdPictures = os
  .route({
    method: 'GET',
    path: '/characters/{id}/pictures',
    tags: ['characters'],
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
  .output(CharacterPicturesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCharacters = os
  .route({
    method: 'GET',
    path: '/characters',
    tags: ['characters'],
    successDescription: 'Returns search results for characters',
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
      'order_by?': CharactersSearchQueryOrderbySchema,
      'sort?': SearchQuerySortSchema,
      'letter?': type('string'),
    }),
  )
  .output(CharactersSearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
