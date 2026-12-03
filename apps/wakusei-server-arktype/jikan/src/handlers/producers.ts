import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ExternalLinksSchema,
  ProducerFullSchema,
  ProducerSchema,
  ProducersQueryOrderbySchema,
  ProducersSchema,
  SearchQuerySortSchema,
} from '../components'

export const getProducersId = os
  .route({
    method: 'GET',
    path: '/producers/{id}',
    tags: ['producers'],
    successDescription: 'Returns producer resource',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'data?': ProducerSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProducersIdFull = os
  .route({
    method: 'GET',
    path: '/producers/{id}/full',
    tags: ['producers'],
    successDescription: 'Returns producer resource',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'data?': ProducerFullSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProducersIdExternal = os
  .route({
    method: 'GET',
    path: '/producers/{id}/external',
    tags: ['producers'],
    successDescription: "Returns producer's external links",
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ExternalLinksSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProducers = os
  .route({
    method: 'GET',
    path: '/producers',
    tags: ['producers'],
    successDescription: 'Returns producers collection',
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
      'order_by?': ProducersQueryOrderbySchema,
      'sort?': SearchQuerySortSchema,
      'letter?': type('string'),
    }),
  )
  .output(ProducersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
