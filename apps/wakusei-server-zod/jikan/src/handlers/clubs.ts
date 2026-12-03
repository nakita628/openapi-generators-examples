import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ data: ClubSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClubsIdMembers = os
  .route({
    method: 'GET',
    path: '/clubs/{id}/members',
    tags: ['clubs'],
    successDescription: 'Returns Club Members Resource',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.intersection(PaginationSchema, ClubMemberSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClubsIdStaff = os
  .route({
    method: 'GET',
    path: '/clubs/{id}/staff',
    tags: ['clubs'],
    successDescription: 'Returns Club Staff',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
      type: ClubSearchQueryTypeSchema.exactOptional(),
      category: ClubSearchQueryCategorySchema.exactOptional(),
      order_by: ClubSearchQueryOrderbySchema.exactOptional(),
      sort: SearchQuerySortSchema.exactOptional(),
      letter: z.string().exactOptional(),
    }),
  )
  .output(ClubsSearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
