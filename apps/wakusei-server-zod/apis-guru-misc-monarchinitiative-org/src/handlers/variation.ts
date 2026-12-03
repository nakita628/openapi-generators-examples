import { os } from '@orpc/server'
import * as z from 'zod'
import { AssociationSchema, PageOfVariantSetsSchema, VariantSetSchema } from '../components'

export const getVariationSet = os
  .route({
    method: 'GET',
    path: '/variation/set/',
    tags: ['variation/set'],
    summary: 'Returns list of variant sets',
    successDescription: 'Success',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([
            z.literal(2),
            z.literal(10),
            z.literal(20),
            z.literal(30),
            z.literal(40),
            z.literal(50),
          ]),
        )
        .default(10)
        .exactOptional(),
    }),
  )
  .output(PageOfVariantSetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVariationSet = os
  .route({
    method: 'POST',
    path: '/variation/set/',
    tags: ['variation/set'],
    summary: 'Creates a new variant set',
    successDescription: 'Success',
  })
  .input(VariantSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVariationSetAnalyzeId = os
  .route({
    method: 'GET',
    path: '/variation/set/analyze/{id}',
    tags: ['variation/set'],
    summary: 'Returns list of matches',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string() }))
  .output(z.array(AssociationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVariationSetArchiveYearMonthDay = os
  .route({
    method: 'GET',
    path: '/variation/set/archive/{year}/{month}/{day}',
    tags: ['variation/set'],
    summary: 'Returns list of variant sets from a specified time period',
    successDescription: 'Success',
  })
  .input(
    z.object({
      year: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      month: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      day: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([
            z.literal(2),
            z.literal(10),
            z.literal(20),
            z.literal(30),
            z.literal(40),
            z.literal(50),
          ]),
        )
        .default(10)
        .exactOptional(),
    }),
  )
  .output(PageOfVariantSetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVariationSetId = os
  .route({
    method: 'GET',
    path: '/variation/set/{id}',
    tags: ['variation/set'],
    summary: 'Returns a variant set',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string() }))
  .output(VariantSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVariationSetId = os
  .route({
    method: 'PUT',
    path: '/variation/set/{id}',
    tags: ['variation/set'],
    summary: 'Updates a variant set',
    successStatus: 204,
    successDescription: 'VariantSet successfully updated.',
  })
  .input(
    z.object({
      id: z.string(),
      body: z.string().meta({ description: 'Article content' }),
      category: z.string().exactOptional(),
      category_id: z.int().exactOptional(),
      pub_date: z.iso.datetime({ offset: true }).exactOptional(),
      title: z.string().meta({ description: 'Article title' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVariationSetId = os
  .route({
    method: 'DELETE',
    path: '/variation/set/{id}',
    tags: ['variation/set'],
    summary: 'Deletes variant set',
    successStatus: 204,
    successDescription: 'VariantSet successfully deleted.',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
