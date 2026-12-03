import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BatchCheckPermissionResultSchema,
  CheckPermissionResultSchema,
  ExpandedPermissionTreeSchema,
  RelationshipSchema,
  RelationshipsSchema,
  SubjectSetSchema,
} from '../components'

export const getRelationTuples = os
  .route({
    method: 'GET',
    path: '/relation-tuples',
    tags: ['relationship'],
    summary: 'Query relationships',
    description:
      'Get all relationships that match the query. Only the namespace field is required.',
    successDescription: 'relationships',
  })
  .input(
    type({
      'page_size?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'page_token?': type('string'),
      'namespace?': type('string'),
      'object?': type('string'),
      'relation?': type('string'),
      'subject_id?': type('string'),
      'subject_set.namespace?': type('string'),
      'subject_set.object?': type('string'),
      'subject_set.relation?': type('string'),
    }),
  )
  .output(RelationshipsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRelationTuplesBatchCheck = os
  .route({
    method: 'POST',
    path: '/relation-tuples/batch/check',
    tags: ['permission'],
    summary: 'Batch check permissions',
    description:
      'To learn how relationship tuples and the check works, head over to [the documentation](https://www.ory.com/docs/keto/concepts/api-overview).',
    successDescription: 'batchCheckPermissionResult',
  })
  .input(
    type({
      'max-depth?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'tuples?': type(RelationshipSchema).array(),
    }),
  )
  .output(BatchCheckPermissionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRelationTuplesCheck = os
  .route({
    method: 'GET',
    path: '/relation-tuples/check',
    tags: ['permission'],
    summary: 'Check a permission',
    description:
      'To learn how relationship tuples and the check works, head over to [the documentation](https://www.ory.com/docs/keto/concepts/api-overview).',
    successDescription: 'checkPermissionResult',
  })
  .input(
    type({
      'namespace?': type('string'),
      'object?': type('string'),
      'relation?': type('string'),
      'subject_id?': type('string'),
      'subject_set.namespace?': type('string'),
      'subject_set.object?': type('string'),
      'subject_set.relation?': type('string'),
      'max-depth?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(CheckPermissionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRelationTuplesCheck = os
  .route({
    method: 'POST',
    path: '/relation-tuples/check',
    tags: ['permission'],
    summary: 'Check a permission',
    description:
      'To learn how relationship tuples and the check works, head over to [the documentation](https://www.ory.com/docs/keto/concepts/api-overview).',
    successDescription: 'checkPermissionResult',
  })
  .input(
    type({
      'max-depth?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'namespace?': type('string').describe('Namespace to query'),
      'object?': type('string').describe('Object to query'),
      'relation?': type('string').describe('Relation to query'),
      'subject_id?': type('string').describe(
        'SubjectID to query\n\nEither SubjectSet or SubjectID can be provided.',
      ),
      'subject_set?': SubjectSetSchema,
    }),
  )
  .output(CheckPermissionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRelationTuplesCheckOpenapi = os
  .route({
    method: 'GET',
    path: '/relation-tuples/check/openapi',
    tags: ['permission'],
    summary: 'Check a permission',
    description:
      'To learn how relationship tuples and the check works, head over to [the documentation](https://www.ory.com/docs/keto/concepts/api-overview).',
    successDescription: 'checkPermissionResult',
  })
  .input(
    type({
      'namespace?': type('string'),
      'object?': type('string'),
      'relation?': type('string'),
      'subject_id?': type('string'),
      'subject_set.namespace?': type('string'),
      'subject_set.object?': type('string'),
      'subject_set.relation?': type('string'),
      'max-depth?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(CheckPermissionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRelationTuplesCheckOpenapi = os
  .route({
    method: 'POST',
    path: '/relation-tuples/check/openapi',
    tags: ['permission'],
    summary: 'Check a permission',
    description:
      'To learn how relationship tuples and the check works, head over to [the documentation](https://www.ory.com/docs/keto/concepts/api-overview).',
    successDescription: 'checkPermissionResult',
  })
  .input(
    type({
      'max-depth?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'namespace?': type('string').describe('Namespace to query'),
      'object?': type('string').describe('Object to query'),
      'relation?': type('string').describe('Relation to query'),
      'subject_id?': type('string').describe(
        'SubjectID to query\n\nEither SubjectSet or SubjectID can be provided.',
      ),
      'subject_set?': SubjectSetSchema,
    }),
  )
  .output(CheckPermissionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRelationTuplesExpand = os
  .route({
    method: 'GET',
    path: '/relation-tuples/expand',
    tags: ['permission'],
    summary: 'Expand a Relationship into permissions.',
    description: 'Use this endpoint to expand a relationship tuple into permissions.',
    successDescription: 'expandedPermissionTree',
  })
  .input(
    type({
      namespace: type('string'),
      object: type('string'),
      relation: type('string'),
      'max-depth?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(ExpandedPermissionTreeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
