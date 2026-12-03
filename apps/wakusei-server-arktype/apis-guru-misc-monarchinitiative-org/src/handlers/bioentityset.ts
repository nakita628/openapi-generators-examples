import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'subject?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'background?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'object_category?': type('string'),
      'object_slim?': type('string'),
    }),
  )
  .output(type(AssociationResultsSchema).array())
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
    type({
      'subject?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'background?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'object_category?': type('string'),
      'object_slim?': type('string'),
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
    type({
      'subject?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'background?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'object_category?': type('string'),
      'object_slim?': type('string'),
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
    type({
      'subject?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(type(AssociationResultsSchema).array())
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
    type({
      'object_category?': type('string'),
      'subject?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'background?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'subject_category?': type('string'),
      'max_p_value?': type('string'),
      'ontology?': type('string'),
      'taxon?': type('string'),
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
    type({
      subject: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      slim: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude_automatic_assertions?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'rows?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      'relationship_type?': type("'involved_in' | 'acts_upstream_of_or_within'"),
      subject: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      slim: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude_automatic_assertions?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'rows?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      subject: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      slim: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude_automatic_assertions?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'rows?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
