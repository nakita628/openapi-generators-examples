import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  BatchCheckPermissionResultSchema,
  CheckOplSyntaxResultSchema,
  CheckPermissionResultSchema,
  CreateRelationshipBodySchema,
  ExpandedPermissionTreeSchema,
  RelationshipNamespacesSchema,
  RelationshipPatchSchema,
  RelationshipSchema,
  RelationshipsSchema,
  SubjectSetSchema,
} from './components'

export const contract = {
  putAdminRelationTuples: oc
    .route({
      method: 'PUT',
      path: '/admin/relation-tuples',
      tags: ['relationship'],
      summary: 'Create a Relationship',
      description: 'Use this endpoint to create a relationship.',
      successStatus: 201,
      successDescription: 'relationship',
    })
    .input(CreateRelationshipBodySchema)
    .output(RelationshipSchema),
  deleteAdminRelationTuples: oc
    .route({
      method: 'DELETE',
      path: '/admin/relation-tuples',
      tags: ['relationship'],
      summary: 'Delete Relationships',
      description: 'Use this endpoint to delete relationships',
      successStatus: 204,
      successDescription:
        'Empty responses are sent when, for example, resources are deleted. The HTTP status code for empty responses is typically 204.',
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
      }),
    ),
  patchAdminRelationTuples: oc
    .route({
      method: 'PATCH',
      path: '/admin/relation-tuples',
      tags: ['relationship'],
      summary: 'Patch Multiple Relationships',
      description: 'Use this endpoint to patch one or more relationships.',
      successStatus: 204,
      successDescription:
        'Empty responses are sent when, for example, resources are deleted. The HTTP status code for empty responses is typically 204.',
    })
    .input(v.array(RelationshipPatchSchema)),
  getHealthAlive: oc
    .route({
      method: 'GET',
      path: '/health/alive',
      tags: ['metadata'],
      summary: 'Check HTTP Server Status',
      description:
        'This endpoint returns a HTTP 200 status code when Ory Keto is accepting incoming\nHTTP requests. This status does currently not include checks whether the database connection is working.\n\nIf the service supports TLS Edge Termination, this endpoint does not require the\n`X-Forwarded-Proto` header to be set.\n\nBe aware that if you are running multiple nodes of this service, the health status will never\nrefer to the cluster state, only to a single instance.',
      successDescription: 'Ory Keto is ready to accept connections.',
    })
    .output(v.object({ status: v.pipe(v.string(), v.description('Always "ok".')) })),
  getHealthReady: oc
    .route({
      method: 'GET',
      path: '/health/ready',
      tags: ['metadata'],
      summary: 'Check HTTP Server and Database Status',
      description:
        'This endpoint returns a HTTP 200 status code when Ory Keto is up running and the environment dependencies (e.g.\nthe database) are responsive as well.\n\nIf the service supports TLS Edge Termination, this endpoint does not require the\n`X-Forwarded-Proto` header to be set.\n\nBe aware that if you are running multiple nodes of Ory Keto, the health status will never\nrefer to the cluster state, only to a single instance.',
      successDescription: 'Ory Keto is ready to accept requests.',
    })
    .output(v.object({ status: v.pipe(v.string(), v.description('Always "ok".')) })),
  getNamespaces: oc
    .route({
      method: 'GET',
      path: '/namespaces',
      tags: ['relationship'],
      summary: 'Query namespaces',
      description: 'Get all namespaces',
      successDescription: 'relationshipNamespaces',
    })
    .output(RelationshipNamespacesSchema),
  postOplSyntaxCheck: oc
    .route({
      method: 'POST',
      path: '/opl/syntax/check',
      tags: ['relationship'],
      summary: 'Check the syntax of an OPL file',
      description: 'The OPL file is expected in the body of the request.',
      successDescription: 'checkOplSyntaxResult',
    })
    .output(CheckOplSyntaxResultSchema),
  getRelationTuples: oc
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
    .output(RelationshipsSchema),
  postRelationTuplesBatchCheck: oc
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
    .output(BatchCheckPermissionResultSchema),
  getRelationTuplesCheck: oc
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
    .output(CheckPermissionResultSchema),
  postRelationTuplesCheck: oc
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
    .output(CheckPermissionResultSchema),
  getRelationTuplesCheckOpenapi: oc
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
    .output(CheckPermissionResultSchema),
  postRelationTuplesCheckOpenapi: oc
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
    .output(CheckPermissionResultSchema),
  getRelationTuplesExpand: oc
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
    .output(ExpandedPermissionTreeSchema),
  getVersion: oc
    .route({
      method: 'GET',
      path: '/version',
      tags: ['metadata'],
      summary: 'Return Running Software Version.',
      description:
        'This endpoint returns the version of Ory Keto.\n\nIf the service supports TLS Edge Termination, this endpoint does not require the\n`X-Forwarded-Proto` header to be set.\n\nBe aware that if you are running multiple nodes of this service, the version will never\nrefer to the cluster state, only to a single instance.',
      successDescription: 'Returns the Ory Keto version.',
    })
    .output(v.object({ version: v.pipe(v.string(), v.description('The version of Ory Keto.')) })),
}
