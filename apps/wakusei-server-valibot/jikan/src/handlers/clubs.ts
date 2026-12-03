import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ClubMemberSchema,
  ClubRelationsSchema,
  ClubSchema,
  ClubSearchQueryCategorySchema,
  ClubSearchQueryOrderbySchema,
  ClubSearchQueryTypeSchema,
  ClubStaffSchema,
  ClubsSearchSchema,
  PaginationSchema,
  SearchQuerySortSchema,
} from '../components'

export const getClubsId = os
  .route({
    method: 'GET',
    path: '/clubs/{id}',
    tags: ['clubs'],
    successDescription: 'Returns Club Resource',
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
  .output(v.partial(v.object({ data: ClubSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClubsIdMembers = os
  .route({
    method: 'GET',
    path: '/clubs/{id}/members',
    tags: ['clubs'],
    successDescription: 'Returns Club Members Resource',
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
    }),
  )
  .output(v.intersect([PaginationSchema, ClubMemberSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClubsIdStaff = os
  .route({
    method: 'GET',
    path: '/clubs/{id}/staff',
    tags: ['clubs'],
    successDescription: 'Returns Club Staff',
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
  .output(ClubStaffSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClubsIdRelations = os
  .route({
    method: 'GET',
    path: '/clubs/{id}/relations',
    tags: ['clubs'],
    successDescription: 'Returns Club Relations',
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
  .output(ClubRelationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClubs = os
  .route({
    method: 'GET',
    path: '/clubs',
    tags: ['clubs'],
    successDescription: 'Returns search results for clubs',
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
      type: v.optional(ClubSearchQueryTypeSchema),
      category: v.optional(ClubSearchQueryCategorySchema),
      order_by: v.optional(ClubSearchQueryOrderbySchema),
      sort: v.optional(SearchQuerySortSchema),
      letter: v.optional(v.string()),
    }),
  )
  .output(ClubsSearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
