import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [2, 10, 20, 30, 40, 50] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(2),
                v.literal(10),
                v.literal(20),
                v.literal(30),
                v.literal(40),
                v.literal(50),
              ]),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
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
  .input(v.object({ id: v.string() }))
  .output(v.array(AssociationSchema))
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
    v.object({
      year: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      month: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      day: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [2, 10, 20, 30, 40, 50] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(2),
                v.literal(10),
                v.literal(20),
                v.literal(30),
                v.literal(40),
                v.literal(50),
              ]),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      body: v.pipe(v.string(), v.description('Article content')),
      category: v.optional(v.string()),
      category_id: v.optional(v.pipe(v.number(), v.integer())),
      pub_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      title: v.pipe(v.string(), v.description('Article title')),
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
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
