import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'nextPageToken?': type('string'),
      'namespaceFilter.includeDeleted?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    type({
      namespace: type('string'),
      'id?': type('string'),
      'weakConsistency?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ namespace: type('string') }))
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
    type({
      namespace: type('string'),
      'updateInfo?': UpdateNamespaceInfoSchema,
      'config?': NamespaceConfigSchema,
      'replicationConfig?': NamespaceReplicationConfigSchema,
      'securityToken?': type('string'),
      'deleteBadBinary?': type('string'),
      'promoteNamespace?': type('boolean').describe(
        'promote local namespace to global namespace. Ignored if namespace is already global namespace.',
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
    type({
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'nextPageToken?': type('string'),
      'name?': type('string'),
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
  .input(type({ id: type('string') }))
  .output(GetNexusEndpointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteClusterNexusEndpointsId = os
  .route({
    method: 'DELETE',
    path: '/cluster/nexus/endpoints/{id}',
    tags: ['OperatorService'],
    description: 'Delete an incoming Nexus service by ID.',
  })
  .input(type({ id: type('string'), 'version?': type('string') }))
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
    type({
      id: type('string'),
      'version?': type('string').describe(
        'Data version for this endpoint. Must match current version.',
      ),
      'spec?': EndpointSpecSchema,
    }),
  )
  .output(UpdateNexusEndpointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
