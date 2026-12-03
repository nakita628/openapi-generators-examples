import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.partial(v.object({ data: PersonFullSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPeopleId = os
  .route({
    method: 'GET',
    path: '/people/{id}',
    tags: ['people'],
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
  .output(v.partial(v.object({ data: PersonSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPeopleIdAnime = os
  .route({
    method: 'GET',
    path: '/people/{id}/anime',
    tags: ['people'],
    successDescription: "Returns person's anime staff positions",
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
      order_by: v.optional(PeopleSearchQueryOrderbySchema),
      sort: v.optional(SearchQuerySortSchema),
      letter: v.optional(v.string()),
    }),
  )
  .output(PeopleSearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
