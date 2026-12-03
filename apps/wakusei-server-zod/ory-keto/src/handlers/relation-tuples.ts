import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      page_size: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).default(250n).exactOptional(),
      page_token: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      object: z.string().exactOptional(),
      relation: z.string().exactOptional(),
      subject_id: z.string().exactOptional(),
      'subject_set.namespace': z.string().exactOptional(),
      'subject_set.object': z.string().exactOptional(),
      'subject_set.relation': z.string().exactOptional(),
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
    z.object({
      'max-depth': z.coerce.bigint().pipe(z.int64()).exactOptional(),
      tuples: z.array(RelationshipSchema).exactOptional(),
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
    z.object({
      namespace: z.string().exactOptional(),
      object: z.string().exactOptional(),
      relation: z.string().exactOptional(),
      subject_id: z.string().exactOptional(),
      'subject_set.namespace': z.string().exactOptional(),
      'subject_set.object': z.string().exactOptional(),
      'subject_set.relation': z.string().exactOptional(),
      'max-depth': z.coerce.bigint().pipe(z.int64()).exactOptional(),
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
    z.object({
      'max-depth': z.coerce.bigint().pipe(z.int64()).exactOptional(),
      namespace: z.string().meta({ description: 'Namespace to query' }).exactOptional(),
      object: z.string().meta({ description: 'Object to query' }).exactOptional(),
      relation: z.string().meta({ description: 'Relation to query' }).exactOptional(),
      subject_id: z
        .string()
        .meta({
          description: 'SubjectID to query\n\nEither SubjectSet or SubjectID can be provided.',
        })
        .exactOptional(),
      subject_set: SubjectSetSchema.exactOptional(),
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
    z.object({
      namespace: z.string().exactOptional(),
      object: z.string().exactOptional(),
      relation: z.string().exactOptional(),
      subject_id: z.string().exactOptional(),
      'subject_set.namespace': z.string().exactOptional(),
      'subject_set.object': z.string().exactOptional(),
      'subject_set.relation': z.string().exactOptional(),
      'max-depth': z.coerce.bigint().pipe(z.int64()).exactOptional(),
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
    z.object({
      'max-depth': z.coerce.bigint().pipe(z.int64()).exactOptional(),
      namespace: z.string().meta({ description: 'Namespace to query' }).exactOptional(),
      object: z.string().meta({ description: 'Object to query' }).exactOptional(),
      relation: z.string().meta({ description: 'Relation to query' }).exactOptional(),
      subject_id: z
        .string()
        .meta({
          description: 'SubjectID to query\n\nEither SubjectSet or SubjectID can be provided.',
        })
        .exactOptional(),
      subject_set: SubjectSetSchema.exactOptional(),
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
    z.object({
      namespace: z.string(),
      object: z.string(),
      relation: z.string(),
      'max-depth': z.coerce.bigint().pipe(z.int64()).exactOptional(),
    }),
  )
  .output(ExpandedPermissionTreeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
