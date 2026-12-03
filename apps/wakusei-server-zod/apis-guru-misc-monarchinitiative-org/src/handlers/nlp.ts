import { os } from '@orpc/server'
import * as z from 'zod'
import { EntityAnnotationResultSchema } from '../components'

export const getNlpAnnotate = os
  .route({
    method: 'GET',
    path: '/nlp/annotate/',
    tags: ['nlp/annotate'],
    summary: 'Annotate a given text using SciGraph annotator',
    successDescription: 'Success',
  })
  .input(
    z.object({
      content: z.string().exactOptional(),
      include_category: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      exclude_category: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      min_length: z.string().default('4').exactOptional(),
      longest_only: z.stringbool().default(false).exactOptional(),
      include_abbreviation: z.stringbool().default(false).exactOptional(),
      include_acronym: z.stringbool().default(false).exactOptional(),
      include_numbers: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNlpAnnotate = os
  .route({
    method: 'POST',
    path: '/nlp/annotate/',
    tags: ['nlp/annotate'],
    summary: 'Annotate a given text using SciGraph annotator',
    successDescription: 'Success',
  })
  .input(
    z.object({
      content: z.string().exactOptional(),
      include_category: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      exclude_category: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      min_length: z.string().default('4').exactOptional(),
      longest_only: z.stringbool().default(false).exactOptional(),
      include_abbreviation: z.stringbool().default(false).exactOptional(),
      include_acronym: z.stringbool().default(false).exactOptional(),
      include_numbers: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNlpAnnotateEntities = os
  .route({
    method: 'GET',
    path: '/nlp/annotate/entities',
    tags: ['nlp/annotate'],
    summary: 'Annotate a given content using SciGraph annotator and get all entities from content',
    successDescription: 'Success',
  })
  .input(
    z.object({
      content: z.string().exactOptional(),
      include_category: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      exclude_category: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      min_length: z.string().default('4').exactOptional(),
      longest_only: z.stringbool().default(false).exactOptional(),
      include_abbreviation: z.stringbool().default(false).exactOptional(),
      include_acronym: z.stringbool().default(false).exactOptional(),
      include_numbers: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(EntityAnnotationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNlpAnnotateEntities = os
  .route({
    method: 'POST',
    path: '/nlp/annotate/entities',
    tags: ['nlp/annotate'],
    summary: 'Annotate a given content using SciGraph annotator and get all entities from content',
    successDescription: 'Success',
  })
  .input(
    z.object({
      content: z.string().exactOptional(),
      include_category: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      exclude_category: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      min_length: z.string().default('4').exactOptional(),
      longest_only: z.stringbool().default(false).exactOptional(),
      include_abbreviation: z.stringbool().default(false).exactOptional(),
      include_acronym: z.stringbool().default(false).exactOptional(),
      include_numbers: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(EntityAnnotationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
