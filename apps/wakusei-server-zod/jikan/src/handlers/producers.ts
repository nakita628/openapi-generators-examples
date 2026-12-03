import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ data: ProducerSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProducersIdFull = os
  .route({
    method: 'GET',
    path: '/producers/{id}/full',
    tags: ['producers'],
    successDescription: 'Returns producer resource',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.object({ data: ProducerFullSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProducersIdExternal = os
  .route({
    method: 'GET',
    path: '/producers/{id}/external',
    tags: ['producers'],
    successDescription: "Returns producer's external links",
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
      order_by: ProducersQueryOrderbySchema.exactOptional(),
      sort: SearchQuerySortSchema.exactOptional(),
      letter: z.string().exactOptional(),
    }),
  )
  .output(ProducersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
