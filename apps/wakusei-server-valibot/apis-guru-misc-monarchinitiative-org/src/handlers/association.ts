import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      object: v.string(),
      subject: v.string(),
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
      evidence: v.optional(v.string()),
      unselect_evidence: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
      use_compact_associations: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(v.array(AssociationResultsSchema))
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
    v.object({
      subject_category: v.string(),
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
      evidence: v.optional(v.string()),
      unselect_evidence: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
      use_compact_associations: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      subject_taxon: v.optional(v.string()),
      object_taxon: v.optional(v.string()),
      relation: v.optional(v.string()),
    }),
  )
  .output(v.array(AssociationResultsSchema))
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
    v.object({
      object_category: v.string(),
      subject_category: v.string(),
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
      evidence: v.optional(v.string()),
      unselect_evidence: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
      use_compact_associations: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      subject: v.optional(v.string()),
      object: v.optional(v.string()),
      subject_taxon: v.optional(v.string()),
      object_taxon: v.optional(v.string()),
      relation: v.optional(v.string()),
    }),
  )
  .output(v.array(AssociationResultsSchema))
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
    v.object({
      subject: v.string(),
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
      evidence: v.optional(v.string()),
      unselect_evidence: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
      use_compact_associations: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      object_taxon: v.optional(v.string()),
      relation: v.optional(v.string()),
    }),
  )
  .output(v.array(AssociationResultsSchema))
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
    v.object({
      object: v.string(),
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
      evidence: v.optional(v.string()),
      unselect_evidence: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
      use_compact_associations: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(v.array(AssociationResultsSchema))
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
    v.object({
      association_type: v.string(),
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
      evidence: v.optional(v.string()),
      unselect_evidence: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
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
      use_compact_associations: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      subject: v.optional(v.string()),
      object: v.optional(v.string()),
    }),
  )
  .output(v.array(AssociationResultsSchema))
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
  .input(v.object({ id: v.string() }))
  .output(v.array(AssociationResultsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
