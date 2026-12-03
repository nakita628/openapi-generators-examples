import { os } from '@orpc/server'
import * as z from 'zod'
import { AutocompleteResultsSchema, LayResultsSchema, SearchResultSchema } from '../components'

export const getSearchEntityAutocompleteTerm = os
  .route({
    method: 'GET',
    path: '/search/entity/autocomplete/{term}',
    tags: ['search'],
    summary: 'Returns list of matching concepts or entities using lexical search',
    successDescription: 'Success',
  })
  .input(
    z.object({
      term: z.string(),
      fq: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      category: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      prefix: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      include_eqs: z.stringbool().default(false).exactOptional(),
      boost_fx: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      boost_q: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      taxon: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      rows: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .exactOptional(),
      start: z.string().default('0').exactOptional(),
      highlight_class: z.string().exactOptional(),
      min_match: z.string().exactOptional(),
      exclude_groups: z.stringbool().default(false).exactOptional(),
      minimal_tokenizer: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(AutocompleteResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchEntityHpoPlTerm = os
  .route({
    method: 'GET',
    path: '/search/entity/hpo-pl/{term}',
    tags: ['search'],
    summary: 'Returns list of matching concepts or entities using lexical search',
    successDescription: 'Success',
  })
  .input(
    z.object({
      term: z.string(),
      rows: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      start: z.string().default('0').exactOptional(),
      phenotype_group: z.string().exactOptional(),
      phenotype_group_label: z.string().exactOptional(),
      anatomical_system: z.string().exactOptional(),
      anatomical_system_label: z.string().exactOptional(),
      highlight_class: z.string().exactOptional(),
    }),
  )
  .output(LayResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchEntityTerm = os
  .route({
    method: 'GET',
    path: '/search/entity/{term}',
    tags: ['search'],
    summary: 'Returns list of matching concepts or entities using lexical search',
    successDescription: 'Success',
  })
  .input(
    z.object({
      term: z.string(),
      fq: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      category: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      prefix: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      include_eqs: z.stringbool().default(false).exactOptional(),
      boost_fx: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      boost_q: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      taxon: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      rows: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .exactOptional(),
      start: z.string().default('0').exactOptional(),
      highlight_class: z.string().exactOptional(),
      min_match: z.string().exactOptional(),
      exclude_groups: z.stringbool().default(false).exactOptional(),
      minimal_tokenizer: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(SearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
