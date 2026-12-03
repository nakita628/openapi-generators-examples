import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.partial(v.object({ data: ProducerSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProducersIdFull = os
  .route({
    method: 'GET',
    path: '/producers/{id}/full',
    tags: ['producers'],
    successDescription: 'Returns producer resource',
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
  .output(v.partial(v.object({ data: ProducerFullSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProducersIdExternal = os
  .route({
    method: 'GET',
    path: '/producers/{id}/external',
    tags: ['producers'],
    successDescription: "Returns producer's external links",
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
      order_by: v.optional(ProducersQueryOrderbySchema),
      sort: v.optional(SearchQuerySortSchema),
      letter: v.optional(v.string()),
    }),
  )
  .output(ProducersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
