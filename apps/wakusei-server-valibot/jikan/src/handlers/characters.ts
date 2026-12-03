import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.partial(v.object({ data: CharacterFullSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCharactersId = os
  .route({
    method: 'GET',
    path: '/characters/{id}',
    tags: ['characters'],
    successDescription: 'Returns character resource',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.partial(v.object({ data: CharacterSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCharactersIdAnime = os
  .route({
    method: 'GET',
    path: '/characters/{id}/anime',
    tags: ['characters'],
    successDescription: 'Returns anime that character is in',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      q: v.optional(v.string()),
      order_by: v.optional(CharactersSearchQueryOrderbySchema),
      sort: v.optional(SearchQuerySortSchema),
      letter: v.optional(v.string()),
    }),
  )
  .output(CharactersSearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
