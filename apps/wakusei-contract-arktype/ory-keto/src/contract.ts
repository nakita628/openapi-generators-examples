import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'namespace?': type('string'),
        'object?': type('string'),
        'relation?': type('string'),
        'subject_id?': type('string'),
        'subject_set.namespace?': type('string'),
        'subject_set.object?': type('string'),
        'subject_set.relation?': type('string'),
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
    .input(type(RelationshipPatchSchema).array()),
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
    .output(type({ status: type('string').describe('Always "ok".') })),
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
    .output(type({ status: type('string').describe('Always "ok".') })),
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
    .output(type({ version: type('string').describe('The version of Ory Keto.') })),
}
