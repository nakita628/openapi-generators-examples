import { os } from '@orpc/server'
import * as z from 'zod'
import { AssociationResultsSchema } from '../components'

export const getAssociationBetweenSubjectObject = os
  .route({
    method: 'GET',
    path: '/association/between/{subject}/{object}',
    tags: ['association'],
    summary: 'Returns associations connecting two entities',
    description:
      'Given two entities (e.g. a particular gene and a particular disease), if these two entities\nare connected (directly or indirectly), then return the association objects describing\nthe connection.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      object: z.string(),
      subject: z.string(),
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
      evidence: z.string().exactOptional(),
      unselect_evidence: z.stringbool().default(false).exactOptional(),
      exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
      use_compact_associations: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(z.array(AssociationResultsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssociationFindSubjectCategory = os
  .route({
    method: 'GET',
    path: '/association/find/{subject_category}',
    tags: ['association'],
    summary: 'Returns list of matching associations for a given subject category',
    successDescription: 'Success',
  })
  .input(
    z.object({
      subject_category: z.string(),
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
      evidence: z.string().exactOptional(),
      unselect_evidence: z.stringbool().default(false).exactOptional(),
      exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
      use_compact_associations: z.stringbool().default(false).exactOptional(),
      subject_taxon: z.string().exactOptional(),
      object_taxon: z.string().exactOptional(),
      relation: z.string().exactOptional(),
    }),
  )
  .output(z.array(AssociationResultsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssociationFindSubjectCategoryObjectCategory = os
  .route({
    method: 'GET',
    path: '/association/find/{subject_category}/{object_category}',
    tags: ['association'],
    summary: 'Returns list of matching associations between a given subject and object category',
    successDescription: 'Success',
  })
  .input(
    z.object({
      object_category: z.string(),
      subject_category: z.string(),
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
      evidence: z.string().exactOptional(),
      unselect_evidence: z.stringbool().default(false).exactOptional(),
      exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
      use_compact_associations: z.stringbool().default(false).exactOptional(),
      subject: z.string().exactOptional(),
      object: z.string().exactOptional(),
      subject_taxon: z.string().exactOptional(),
      object_taxon: z.string().exactOptional(),
      relation: z.string().exactOptional(),
    }),
  )
  .output(z.array(AssociationResultsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssociationFromSubject = os
  .route({
    method: 'GET',
    path: '/association/from/{subject}',
    tags: ['association'],
    summary: 'Returns list of matching associations starting from a given subject (source)',
    successDescription: 'Success',
  })
  .input(
    z.object({
      subject: z.string(),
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
      evidence: z.string().exactOptional(),
      unselect_evidence: z.stringbool().default(false).exactOptional(),
      exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
      use_compact_associations: z.stringbool().default(false).exactOptional(),
      object_taxon: z.string().exactOptional(),
      relation: z.string().exactOptional(),
    }),
  )
  .output(z.array(AssociationResultsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssociationToObject = os
  .route({
    method: 'GET',
    path: '/association/to/{object}',
    tags: ['association'],
    summary: 'Returns list of matching associations pointing to a given object (target)',
    successDescription: 'Success',
  })
  .input(
    z.object({
      object: z.string(),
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
      evidence: z.string().exactOptional(),
      unselect_evidence: z.stringbool().default(false).exactOptional(),
      exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
      use_compact_associations: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(z.array(AssociationResultsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssociationTypeAssociationType = os
  .route({
    method: 'GET',
    path: '/association/type/{association_type}',
    tags: ['association'],
    summary: 'Returns list of matching associations of a given type',
    successDescription: 'Success',
  })
  .input(
    z.object({
      association_type: z.string(),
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
      evidence: z.string().exactOptional(),
      unselect_evidence: z.stringbool().default(false).exactOptional(),
      exclude_automatic_assertions: z.stringbool().default(false).exactOptional(),
      use_compact_associations: z.stringbool().default(false).exactOptional(),
      subject: z.string().exactOptional(),
      object: z.string().exactOptional(),
    }),
  )
  .output(z.array(AssociationResultsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssociationId = os
  .route({
    method: 'GET',
    path: '/association/{id}',
    tags: ['association'],
    summary: 'Returns the association with a given identifier',
    description:
      'An association connects, at a minimum, two things, designated subject and object,\nvia some relationship. Associations also include evidence, provenance etc.',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string() }))
  .output(z.array(AssociationResultsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
