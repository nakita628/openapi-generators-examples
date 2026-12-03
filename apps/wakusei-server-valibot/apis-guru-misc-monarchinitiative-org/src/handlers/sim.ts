import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      is_feature_set: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      metric: v.optional(
        v.optional(
          v.picklist(['phenodigm', 'jaccard', 'simGIC', 'resnik', 'symmetric_resnik']),
          'phenodigm',
        ),
      ),
      ref_id: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
      ),
      query_id: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
      ),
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
    v.object({
      id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      absent_id: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
      ),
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
    v.object({
      is_feature_set: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      metric: v.optional(
        v.optional(
          v.picklist(['phenodigm', 'jaccard', 'simGIC', 'resnik', 'symmetric_resnik']),
          'phenodigm',
        ),
      ),
      id: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
      ),
      limit: v.optional(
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
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      taxon: v.optional(v.string()),
    }),
  )
  .output(SimResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
