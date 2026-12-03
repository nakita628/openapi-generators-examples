import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ data: PersonFullSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPeopleId = os
  .route({
    method: 'GET',
    path: '/people/{id}',
    tags: ['people'],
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
  .output(z.object({ data: PersonSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPeopleIdAnime = os
  .route({
    method: 'GET',
    path: '/people/{id}/anime',
    tags: ['people'],
    successDescription: "Returns person's anime staff positions",
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
      order_by: PeopleSearchQueryOrderbySchema.exactOptional(),
      sort: SearchQuerySortSchema.exactOptional(),
      letter: z.string().exactOptional(),
    }),
  )
  .output(PeopleSearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
