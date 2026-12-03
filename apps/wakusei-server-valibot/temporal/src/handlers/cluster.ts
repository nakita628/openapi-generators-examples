import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateNexusEndpointRequestSchema,
  CreateNexusEndpointResponseSchema,
  DeleteNexusEndpointResponseSchema,
  DescribeNamespaceResponseSchema,
  EndpointSpecSchema,
  GetClusterInfoResponseSchema,
  GetNexusEndpointResponseSchema,
  ListNamespacesResponseSchema,
  ListNexusEndpointsResponseSchema,
  ListSearchAttributesResponseSchema,
  NamespaceConfigSchema,
  NamespaceReplicationConfigSchema,
  RegisterNamespaceRequestSchema,
  RegisterNamespaceResponseSchema,
  UpdateNamespaceInfoSchema,
  UpdateNamespaceResponseSchema,
  UpdateNexusEndpointResponseSchema,
} from '../components'

export const getCluster = os
  .route({
    method: 'GET',
    path: '/cluster',
    tags: ['WorkflowService'],
    description: 'GetClusterInfo returns information about temporal cluster',
  })
  .output(GetClusterInfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClusterNamespaces = os
  .route({
    method: 'GET',
    path: '/cluster/namespaces',
    tags: ['WorkflowService'],
    description: 'ListNamespaces returns the information and configuration for all namespaces.',
  })
  .input(
    v.object({
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      nextPageToken: v.optional(v.string()),
      'namespaceFilter.includeDeleted': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(ListNamespacesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClusterNamespaces = os
  .route({
    method: 'POST',
    path: '/cluster/namespaces',
    tags: ['WorkflowService'],
    description:
      'RegisterNamespace creates a new namespace which can be used as a container for all resources.\n\n A Namespace is a top level entity within Temporal, and is used as a container for resources\n like workflow executions, task queues, etc. A Namespace acts as a sandbox and provides\n isolation for all resources within the namespace. All resources belongs to exactly one\n namespace.',
  })
  .input(RegisterNamespaceRequestSchema)
  .output(RegisterNamespaceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClusterNamespacesNamespace = os
  .route({
    method: 'GET',
    path: '/cluster/namespaces/{namespace}',
    tags: ['WorkflowService'],
    description:
      'DescribeNamespace returns the information and configuration for a registered namespace.',
  })
  .input(
    v.object({
      namespace: v.string(),
      id: v.optional(v.string()),
      weakConsistency: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(DescribeNamespaceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClusterNamespacesNamespaceSearchAttributes = os
  .route({
    method: 'GET',
    path: '/cluster/namespaces/{namespace}/search-attributes',
    tags: ['OperatorService'],
    description: 'ListSearchAttributes returns comprehensive information about search attributes.',
  })
  .input(v.object({ namespace: v.string() }))
  .output(ListSearchAttributesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClusterNamespacesNamespaceUpdate = os
  .route({
    method: 'POST',
    path: '/cluster/namespaces/{namespace}/update',
    tags: ['WorkflowService'],
    description:
      'UpdateNamespace is used to update the information and configuration of a registered\n namespace.',
  })
  .input(
    v.object({
      namespace: v.string(),
      updateInfo: v.optional(UpdateNamespaceInfoSchema),
      config: v.optional(NamespaceConfigSchema),
      replicationConfig: v.optional(NamespaceReplicationConfigSchema),
      securityToken: v.optional(v.string()),
      deleteBadBinary: v.optional(v.string()),
      promoteNamespace: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'promote local namespace to global namespace. Ignored if namespace is already global namespace.',
          ),
        ),
      ),
    }),
  )
  .output(UpdateNamespaceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClusterNexusEndpoints = os
  .route({
    method: 'GET',
    path: '/cluster/nexus/endpoints',
    tags: ['OperatorService'],
    description:
      "List all Nexus endpoints for the cluster, sorted by ID in ascending order. Set page_token in the request to the\n next_page_token field of the previous response to get the next page of results. An empty next_page_token\n indicates that there are no more results. During pagination, a newly added service with an ID lexicographically\n earlier than the previous page's last endpoint's ID may be missed.",
  })
  .input(
    v.object({
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      nextPageToken: v.optional(v.string()),
      name: v.optional(v.string()),
    }),
  )
  .output(ListNexusEndpointsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClusterNexusEndpoints = os
  .route({
    method: 'POST',
    path: '/cluster/nexus/endpoints',
    tags: ['OperatorService'],
    description:
      'Create a Nexus endpoint. This will fail if an endpoint with the same name is already registered with a status of\n ALREADY_EXISTS.\n Returns the created endpoint with its initial version. You may use this version for subsequent updates.',
  })
  .input(CreateNexusEndpointRequestSchema)
  .output(CreateNexusEndpointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClusterNexusEndpointsId = os
  .route({
    method: 'GET',
    path: '/cluster/nexus/endpoints/{id}',
    tags: ['OperatorService'],
    description:
      'Get a registered Nexus endpoint by ID. The returned version can be used for optimistic updates.',
  })
  .input(v.object({ id: v.string() }))
  .output(GetNexusEndpointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteClusterNexusEndpointsId = os
  .route({
    method: 'DELETE',
    path: '/cluster/nexus/endpoints/{id}',
    tags: ['OperatorService'],
    description: 'Delete an incoming Nexus service by ID.',
  })
  .input(v.object({ id: v.string(), version: v.optional(v.string()) }))
  .output(DeleteNexusEndpointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClusterNexusEndpointsIdUpdate = os
  .route({
    method: 'POST',
    path: '/cluster/nexus/endpoints/{id}/update',
    tags: ['OperatorService'],
    description:
      "Optimistically update a Nexus endpoint based on provided version as obtained via the `GetNexusEndpoint` or\n `ListNexusEndpointResponse` APIs. This will fail with a status of FAILED_PRECONDITION if the version does not\n match.\n Returns the updated endpoint with its updated version. You may use this version for subsequent updates. You don't\n need to increment the version yourself. The server will increment the version for you after each update.",
  })
  .input(
    v.object({
      id: v.string(),
      version: v.optional(
        v.pipe(
          v.string(),
          v.description('Data version for this endpoint. Must match current version.'),
        ),
      ),
      spec: v.optional(EndpointSpecSchema),
    }),
  )
  .output(UpdateNexusEndpointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
