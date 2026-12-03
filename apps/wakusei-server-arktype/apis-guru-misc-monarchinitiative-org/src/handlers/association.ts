import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      object: type('string'),
      subject: type('string'),
      'rows?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'evidence?': type('string'),
      'unselect_evidence?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'exclude_automatic_assertions?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'use_compact_associations?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(type(AssociationResultsSchema).array())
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
    type({
      subject_category: type('string'),
      'rows?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'evidence?': type('string'),
      'unselect_evidence?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'exclude_automatic_assertions?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'use_compact_associations?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'subject_taxon?': type('string'),
      'object_taxon?': type('string'),
      'relation?': type('string'),
    }),
  )
  .output(type(AssociationResultsSchema).array())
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
    type({
      object_category: type('string'),
      subject_category: type('string'),
      'rows?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'evidence?': type('string'),
      'unselect_evidence?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'exclude_automatic_assertions?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'use_compact_associations?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'subject?': type('string'),
      'object?': type('string'),
      'subject_taxon?': type('string'),
      'object_taxon?': type('string'),
      'relation?': type('string'),
    }),
  )
  .output(type(AssociationResultsSchema).array())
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
    type({
      subject: type('string'),
      'rows?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'evidence?': type('string'),
      'unselect_evidence?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'exclude_automatic_assertions?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'use_compact_associations?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'object_taxon?': type('string'),
      'relation?': type('string'),
    }),
  )
  .output(type(AssociationResultsSchema).array())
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
    type({
      object: type('string'),
      'rows?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'evidence?': type('string'),
      'unselect_evidence?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'exclude_automatic_assertions?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'use_compact_associations?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(type(AssociationResultsSchema).array())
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
    type({
      association_type: type('string'),
      'rows?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'evidence?': type('string'),
      'unselect_evidence?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'exclude_automatic_assertions?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'use_compact_associations?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'subject?': type('string'),
      'object?': type('string'),
    }),
  )
  .output(type(AssociationResultsSchema).array())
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
  .input(type({ id: type('string') }))
  .output(type(AssociationResultsSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
