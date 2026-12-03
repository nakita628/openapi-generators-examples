import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'data?': ClubSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClubsIdMembers = os
  .route({
    method: 'GET',
    path: '/clubs/{id}/members',
    tags: ['clubs'],
    successDescription: 'Returns Club Members Resource',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(PaginationSchema).and(ClubMemberSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClubsIdStaff = os
  .route({
    method: 'GET',
    path: '/clubs/{id}/staff',
    tags: ['clubs'],
    successDescription: 'Returns Club Staff',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
      'type?': ClubSearchQueryTypeSchema,
      'category?': ClubSearchQueryCategorySchema,
      'order_by?': ClubSearchQueryOrderbySchema,
      'sort?': SearchQuerySortSchema,
      'letter?': type('string'),
    }),
  )
  .output(ClubsSearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
