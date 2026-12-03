import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ data: CharacterFullSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCharactersId = os
  .route({
    method: 'GET',
    path: '/characters/{id}',
    tags: ['characters'],
    successDescription: 'Returns character resource',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ data: CharacterSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCharactersIdAnime = os
  .route({
    method: 'GET',
    path: '/characters/{id}/anime',
    tags: ['characters'],
    successDescription: 'Returns anime that character is in',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      q: z.string().exactOptional(),
      order_by: CharactersSearchQueryOrderbySchema.exactOptional(),
      sort: SearchQuerySortSchema.exactOptional(),
      letter: z.string().exactOptional(),
    }),
  )
  .output(CharactersSearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
