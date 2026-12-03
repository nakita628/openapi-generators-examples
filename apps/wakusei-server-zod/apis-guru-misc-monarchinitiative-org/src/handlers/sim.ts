import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CompareInputSchema,
  SimResultSchema,
  SufficiencyOutputSchema,
  SufficiencyPostInputSchema,
} from '../components'

export const getSimCompare = os
  .route({
    method: 'GET',
    path: '/sim/compare',
    tags: ['sim'],
    summary: 'Compare a reference profile vs one profiles',
    successDescription: 'Success',
  })
  .input(
    z.object({
      is_feature_set: z.stringbool().default(true).exactOptional(),
      metric: z
        .enum(['phenodigm', 'jaccard', 'simGIC', 'resnik', 'symmetric_resnik'])
        .default('phenodigm')
        .exactOptional(),
      ref_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .default([])
        .exactOptional(),
      query_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .default([])
        .exactOptional(),
    }),
  )
  .output(SimResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSimCompare = os
  .route({
    method: 'POST',
    path: '/sim/compare',
    tags: ['sim'],
    summary: 'Compare a reference profile vs one or more profiles',
    successDescription: 'Success',
  })
  .input(CompareInputSchema)
  .output(SimResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSimScore = os
  .route({
    method: 'GET',
    path: '/sim/score',
    tags: ['sim'],
    summary: 'Get annotation score',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      absent_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .default([])
        .exactOptional(),
    }),
  )
  .output(SufficiencyOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSimScore = os
  .route({
    method: 'POST',
    path: '/sim/score',
    tags: ['sim'],
    summary: 'Get annotation score',
    successDescription: 'Success',
  })
  .input(SufficiencyPostInputSchema)
  .output(SufficiencyOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSimSearch = os
  .route({
    method: 'GET',
    path: '/sim/search',
    tags: ['sim'],
    summary: 'Search for phenotypically similar diseases or model genes',
    successDescription: 'Success',
  })
  .input(
    z.object({
      is_feature_set: z.stringbool().default(true).exactOptional(),
      metric: z
        .enum(['phenodigm', 'jaccard', 'simGIC', 'resnik', 'symmetric_resnik'])
        .default('phenodigm')
        .exactOptional(),
      id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .default([])
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .exactOptional(),
      taxon: z.string().exactOptional(),
    }),
  )
  .output(SimResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
