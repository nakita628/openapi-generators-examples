import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      page_size: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(1000n),
          ),
          '250',
        ),
      ),
      page_token: v.optional(v.string()),
      namespace: v.optional(v.string()),
      object: v.optional(v.string()),
      relation: v.optional(v.string()),
      subject_id: v.optional(v.string()),
      'subject_set.namespace': v.optional(v.string()),
      'subject_set.object': v.optional(v.string()),
      'subject_set.relation': v.optional(v.string()),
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
    v.object({
      'max-depth': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      tuples: v.optional(v.array(RelationshipSchema)),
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
    v.object({
      namespace: v.optional(v.string()),
      object: v.optional(v.string()),
      relation: v.optional(v.string()),
      subject_id: v.optional(v.string()),
      'subject_set.namespace': v.optional(v.string()),
      'subject_set.object': v.optional(v.string()),
      'subject_set.relation': v.optional(v.string()),
      'max-depth': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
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
    v.object({
      'max-depth': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      namespace: v.optional(v.pipe(v.string(), v.description('Namespace to query'))),
      object: v.optional(v.pipe(v.string(), v.description('Object to query'))),
      relation: v.optional(v.pipe(v.string(), v.description('Relation to query'))),
      subject_id: v.optional(
        v.pipe(
          v.string(),
          v.description('SubjectID to query\n\nEither SubjectSet or SubjectID can be provided.'),
        ),
      ),
      subject_set: v.optional(SubjectSetSchema),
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
    v.object({
      namespace: v.optional(v.string()),
      object: v.optional(v.string()),
      relation: v.optional(v.string()),
      subject_id: v.optional(v.string()),
      'subject_set.namespace': v.optional(v.string()),
      'subject_set.object': v.optional(v.string()),
      'subject_set.relation': v.optional(v.string()),
      'max-depth': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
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
    v.object({
      'max-depth': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      namespace: v.optional(v.pipe(v.string(), v.description('Namespace to query'))),
      object: v.optional(v.pipe(v.string(), v.description('Object to query'))),
      relation: v.optional(v.pipe(v.string(), v.description('Relation to query'))),
      subject_id: v.optional(
        v.pipe(
          v.string(),
          v.description('SubjectID to query\n\nEither SubjectSet or SubjectID can be provided.'),
        ),
      ),
      subject_set: v.optional(SubjectSetSchema),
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
    v.object({
      namespace: v.string(),
      object: v.string(),
      relation: v.string(),
      'max-depth': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  )
  .output(ExpandedPermissionTreeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
