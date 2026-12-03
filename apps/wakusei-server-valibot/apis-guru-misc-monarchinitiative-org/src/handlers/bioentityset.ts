import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      subject: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      background: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      object_category: v.optional(v.string()),
      object_slim: v.optional(v.string()),
    }),
  )
  .output(v.array(AssociationResultsSchema))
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
    v.object({
      subject: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      background: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      object_category: v.optional(v.string()),
      object_slim: v.optional(v.string()),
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
    v.object({
      subject: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      background: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      object_category: v.optional(v.string()),
      object_slim: v.optional(v.string()),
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
    v.object({
      subject: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(v.array(AssociationResultsSchema))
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
    v.object({
      object_category: v.optional(v.string()),
      subject: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      background: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      subject_category: v.optional(v.optional(v.string(), 'gene')),
      max_p_value: v.optional(v.optional(v.string(), '0.05')),
      ontology: v.optional(v.string()),
      taxon: v.optional(v.string()),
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
    v.object({
      subject: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      slim: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude_automatic_assertions: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      rows: v.optional(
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
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      relationship_type: v.optional(
        v.optional(
          v.picklist(['involved_in', 'acts_upstream_of_or_within']),
          'acts_upstream_of_or_within',
        ),
      ),
      subject: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      slim: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude_automatic_assertions: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      rows: v.optional(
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
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      subject: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      slim: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      exclude_automatic_assertions: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      rows: v.optional(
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
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
