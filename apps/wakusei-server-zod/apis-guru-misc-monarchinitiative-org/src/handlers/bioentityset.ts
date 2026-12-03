import { os } from '@orpc/server'
import * as z from 'zod'
import { AssociationResultsSchema } from '../components'

export const getBioentitysetAssociations = os
  .route({
    method: 'GET',
    path: '/bioentityset/associations',
    tags: ['bioentityset'],
    summary: 'Returns compact associations for a given input set',
    successDescription: 'Success',
  })
  .input(
    z.object({
      subject: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      background: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      object_category: z.string().exactOptional(),
      object_slim: z.string().exactOptional(),
    }),
  )
  .output(z.array(AssociationResultsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBioentitysetDescriptorCounts = os
  .route({
    method: 'GET',
    path: '/bioentityset/descriptor/counts',
    tags: ['bioentityset'],
    summary: 'Summary statistics for objects associated',
    successDescription: 'Success',
  })
  .input(
    z.object({
      subject: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      background: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      object_category: z.string().exactOptional(),
      object_slim: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBioentitysetGraph = os
  .route({
    method: 'GET',
    path: '/bioentityset/graph',
    tags: ['bioentityset'],
    summary: 'TODO Graph object spanning all entities',
    successDescription: 'Success',
  })
  .input(
    z.object({
      subject: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      background: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      object_category: z.string().exactOptional(),
      object_slim: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBioentitysetHomologs = os
  .route({
    method: 'GET',
    path: '/bioentityset/homologs/',
    tags: ['bioentityset/homologs'],
    summary: 'Returns homology associations for a given input set of genes',
    successDescription: 'Success',
  })
  .input(
    z.object({
      subject: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(AssociationResultsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBioentitysetOverrepresentation = os
  .route({
    method: 'GET',
    path: '/bioentityset/overrepresentation',
    tags: ['bioentityset'],
    summary: 'Summary statistics for objects associated',
    successDescription: 'Success',
  })
  .input(
    z.object({
      object_category: z.string().exactOptional(),
      subject: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      background: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      subject_category: z.string().default('gene').exactOptional(),
      max_p_value: z.string().default('0.05').exactOptional(),
      ontology: z.string().exactOptional(),
      taxon: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBioentitysetSlimmerAnatomy = os
  .route({
    method: 'GET',
    path: '/bioentityset/slimmer/anatomy',
    tags: ['bioentityset/slimmer'],
    summary: 'For a given gene(s), summarize its annotations over a defined set of slim',
    successDescription: 'Success',
  })
  .input(
    z.object({
      subject: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
      slim: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
      exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
      rows: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100)
        .exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBioentitysetSlimmerFunction = os
  .route({
    method: 'GET',
    path: '/bioentityset/slimmer/function',
    tags: ['bioentityset/slimmer'],
    summary: 'For a given gene(s), summarize its annotations over a defined set of slim',
    successDescription: 'Success',
  })
  .input(
    z.object({
      relationship_type: z
        .enum(['involved_in', 'acts_upstream_of_or_within'])
        .default('acts_upstream_of_or_within')
        .exactOptional(),
      subject: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
      slim: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
      exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
      rows: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100)
        .exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBioentitysetSlimmerPhenotype = os
  .route({
    method: 'GET',
    path: '/bioentityset/slimmer/phenotype',
    tags: ['bioentityset/slimmer'],
    summary: 'For a given gene(s), summarize its annotations over a defined set of slim',
    successDescription: 'Success',
  })
  .input(
    z.object({
      subject: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
      slim: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
      exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
      rows: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100)
        .exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
