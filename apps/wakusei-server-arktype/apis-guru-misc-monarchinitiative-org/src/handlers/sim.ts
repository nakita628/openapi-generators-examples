import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'is_feature_set?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'metric?': type("'phenodigm' | 'jaccard' | 'simGIC' | 'resnik' | 'symmetric_resnik'"),
      'ref_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'query_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
    type({
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'absent_id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
    type({
      'is_feature_set?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'metric?': type("'phenodigm' | 'jaccard' | 'simGIC' | 'resnik' | 'symmetric_resnik'"),
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'taxon?': type('string'),
    }),
  )
  .output(SimResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
