import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  EdgeStackPayloadSchema,
  EndpointsDockerhubStatusResponseSchema,
  EndpointsEndpointDeleteBatchPayloadSchema,
  EndpointsEndpointUpdateRelationsPayloadSchema,
  EndpointsEnvironmentSummaryCountsResponseSchema,
  PortainerEndpointSchema,
  PortainerKubernetesDataSchema,
  PortainerPairSchema,
  PortainerRegistrySchema,
  PortainerTeamAccessPoliciesSchema,
  PortainerUserAccessPoliciesSchema,
  ReleaseReleaseElementSchema,
  ReleaseReleaseSchema,
  SwarmServiceUpdateResponseSchema,
} from '../components'

export const getEndpoints = os
  .route({
    method: 'GET',
    path: '/endpoints',
    tags: ['endpoints'],
    summary: 'List environments(endpoints)',
    description:
      'List all environments(endpoints) based on the current user authorizations. Will\nreturn all environments(endpoints) if using an administrator or team leader account otherwise it will\nonly return authorized environments(endpoints).\n**Access policy**: restricted',
    successDescription: 'Endpoints',
  })
  .input(
    type({
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type(
        "'Name' | 'Group' | 'Status' | 'LastCheckIn' | 'EdgeID' | 'PlatformType' | 'Health' | 'Id'",
      ),
      'order?': type('string'),
      'search?': type('string'),
      'groupIds?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
      ),
      'status?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
      ),
      'types?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('0 | 1 | 2 | 3 | 4 | 5 | 6 | 7'),
          ).array(),
        ),
      ),
      'platformTypes?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('0 | 1 | 2 | 3 | 4'),
          ).array(),
        ),
      ),
      'outdated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'excludeGroupIds?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
      ),
      'tagIds?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
      ),
      'tagsPartialMatch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'endpointIds?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
      ),
      'excludeIds?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
      ),
      'agentVersions?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'edgeAsync?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'edgeDeviceUntrusted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'edgeCheckInPassedSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'excludeSnapshots?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'name?': type('string'),
      'edgeStackId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'edgeStackStatus?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .pipe(type.enumerated(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13)),
      'edgeGroupIds?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
      ),
      'excludeEdgeGroupIds?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
      ),
    }),
  )
  .output(type(PortainerEndpointSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEndpoints = os
  .route({
    method: 'POST',
    path: '/endpoints',
    tags: ['endpoints'],
    summary: 'Create a new environment(endpoint)',
    description:
      'Create a new environment(endpoint) that will be used to manage an environment(endpoint).\n**Access policy**: administrator',
    successDescription: 'Success',
  })
  .output(PortainerEndpointSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEndpoints = os
  .route({
    method: 'DELETE',
    path: '/endpoints',
    tags: ['endpoints'],
    summary: 'Remove multiple environments',
    description:
      'Deprecated: use the `POST` endpoint instead.\nRemove multiple environments and optionally clean-up associated resources.\n**Access policy**: Administrator only.',
    deprecated: true,
    successStatus: 204,
    successDescription: 'Environment(s) successfully deleted.',
  })
  .input(EndpointsEndpointDeleteBatchPayloadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsId = os
  .route({
    method: 'GET',
    path: '/endpoints/{id}',
    tags: ['endpoints'],
    summary: 'Inspect an environment(endpoint)',
    description: 'Retrieve details about an environment(endpoint).\n**Access policy**: restricted',
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'excludeSnapshot?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(PortainerEndpointSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEndpointsId = os
  .route({
    method: 'PUT',
    path: '/endpoints/{id}',
    tags: ['endpoints'],
    summary: 'Update an environment(endpoint)',
    description: 'Update an environment(endpoint).\n**Access policy**: authenticated',
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'AzureApplicationID?': type('string').describe('Azure application ID'),
      'AzureAuthenticationKey?': type('string').describe('Azure authentication key'),
      'AzureTenantID?': type('string').describe('Azure tenant ID'),
      'EdgeCheckinInterval?': type('number.integer').describe(
        'The check in interval for edge agent (in seconds)',
      ),
      'Gpus?': type(PortainerPairSchema).array().describe('GPUs information'),
      'GroupID?': type('number.integer').describe('Group identifier'),
      'Kubernetes?': PortainerKubernetesDataSchema.describe('Associated Kubernetes data'),
      'Name?': type('string').describe(
        'Name that will be used to identify this environment(endpoint)',
      ),
      'PublicURL?': type('string').describe(
        'URL or IP address where exposed containers will be reachable.\\\nDefaults to URL if not specified',
      ),
      'Status?': type('number.integer').describe(
        'The status of the environment(endpoint) (1 - up, 2 - down)',
      ),
      'TLS?': type('boolean').describe('Require TLS to connect against this environment(endpoint)'),
      'TLSSkipClientVerify?': type('boolean').describe('Skip client verification when using TLS'),
      'TLSSkipVerify?': type('boolean').describe('Skip server verification when using TLS'),
      'TagIDs?': type('number.integer[]').describe(
        'List of tag identifiers to which this environment(endpoint) is associated',
      ),
      'TeamAccessPolicies?': PortainerTeamAccessPoliciesSchema,
      'URL?': type('string').describe('URL or IP address of a Docker host'),
      'UserAccessPolicies?': PortainerUserAccessPoliciesSchema,
    }),
  )
  .output(PortainerEndpointSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEndpointsId = os
  .route({
    method: 'DELETE',
    path: '/endpoints/{id}',
    tags: ['endpoints'],
    summary: 'Remove an environment',
    description:
      'Remove the environment associated to the specified identifier and optionally clean-up associated resources.\n**Access policy**: Administrator only.',
    successStatus: 204,
    successDescription: 'Environment successfully deleted.',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEndpointsIdAssociation = os
  .route({
    method: 'PUT',
    path: '/endpoints/{id}/association',
    tags: ['endpoints'],
    summary: 'De-association an edge environment(endpoint)',
    description: 'De-association an edge environment(endpoint).\n**Access policy**: administrator',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEndpointsIdDockerV2BrowsePut = os
  .route({
    method: 'POST',
    path: '/endpoints/{id}/docker/v2/browse/put',
    tags: ['endpoints'],
    summary: 'Upload a file under a specific path on the file system of an environment (endpoint)',
    description:
      'Use this environment(endpoint) to upload TLS files.\n**Access policy**: administrator',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'volumeID?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsIdDockerhubRegistryId = os
  .route({
    method: 'GET',
    path: '/endpoints/{id}/dockerhub/{registryId}',
    tags: ['endpoints'],
    summary: 'fetch docker pull limits',
    description:
      'get docker pull limits for a docker hub registry in the environment\n**Access policy**:',
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      registryId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(EndpointsDockerhubStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEndpointsIdEdgeJobsJobIDLogs = os
  .route({
    method: 'POST',
    path: '/endpoints/{id}/edge/jobs/{jobID}/logs',
    tags: ['edge_agent'],
    summary: 'Update the logs collected from an Edge Job',
    description: '**Access policy**: Edge agent only — requires X-PortainerAgent-EdgeID header',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      jobID: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsIdEdgeStacksStackId = os
  .route({
    method: 'GET',
    path: '/endpoints/{id}/edge/stacks/{stackId}',
    tags: ['edge_agent', 'edge_stacks'],
    summary: 'Inspect an Edge Stack for an Environment',
    description: '**Access policy**: Edge agent only — requires X-PortainerAgent-EdgeID header',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      stackId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(EdgeStackPayloadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsIdEdgeStatus = os
  .route({
    method: 'GET',
    path: '/endpoints/{id}/edge/status',
    tags: ['edge_agent'],
    summary: 'Get environment status',
    description:
      'Endpoint for edge agent to check status of environment\n**Access policy**: Edge agent only — requires X-PortainerAgent-EdgeID header',
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEndpointsIdForceupdateservice = os
  .route({
    method: 'PUT',
    path: '/endpoints/{id}/forceupdateservice',
    tags: ['endpoints'],
    summary: 'force update a docker service',
    description: 'force update a docker service\n**Access policy**: authenticated',
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'PullImage?': type('boolean').describe('PullImage if true will pull the image'),
      'ServiceID?': type('string').describe('ServiceId to update'),
    }),
  )
  .output(SwarmServiceUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsIdKubernetesHelm = os
  .route({
    method: 'GET',
    path: '/endpoints/{id}/kubernetes/helm',
    tags: ['helm'],
    summary: 'List Helm Releases',
    description: '**Access policy**: authenticated',
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'namespace?': type('string'),
      'filter?': type('string'),
      'selector?': type('string'),
    }),
  )
  .output(type(ReleaseReleaseElementSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEndpointsIdKubernetesHelm = os
  .route({
    method: 'POST',
    path: '/endpoints/{id}/kubernetes/helm',
    tags: ['helm'],
    summary: 'Install Helm Chart',
    description: '**Access policy**: authenticated',
    successStatus: 201,
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'atomic?': type('boolean'),
      'chart?': type('string'),
      'name?': type('string'),
      'namespace?': type('string'),
      'repo?': type('string'),
      'values?': type('string'),
      'version?': type('string'),
    }),
  )
  .output(ReleaseReleaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsIdKubernetesHelmRelease = os
  .route({
    method: 'GET',
    path: '/endpoints/{id}/kubernetes/helm/{release}',
    tags: ['helm'],
    summary: 'Get a helm release',
    description: 'Get details of a helm release by release name\n**Access policy**: authenticated',
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      release: type('string'),
      'namespace?': type('string'),
      'showResources?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'revision?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ReleaseReleaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEndpointsIdKubernetesHelmRelease = os
  .route({
    method: 'DELETE',
    path: '/endpoints/{id}/kubernetes/helm/{release}',
    tags: ['helm'],
    summary: 'Delete Helm Release',
    description: '**Access policy**: authenticated',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      release: type('string'),
      'namespace?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsIdKubernetesHelmReleaseHistory = os
  .route({
    method: 'GET',
    path: '/endpoints/{id}/kubernetes/helm/{release}/history',
    tags: ['helm'],
    summary: 'Get a historical list of releases',
    description:
      'Get a historical list of releases by release name\n**Access policy**: authenticated',
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      release: type('string'),
      'namespace?': type('string'),
    }),
  )
  .output(type(ReleaseReleaseSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEndpointsIdKubernetesHelmReleaseRollback = os
  .route({
    method: 'POST',
    path: '/endpoints/{id}/kubernetes/helm/{release}/rollback',
    tags: ['helm'],
    summary: 'Rollback a helm release',
    description: 'Rollback a helm release to a previous revision\n**Access policy**: authenticated',
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      release: type('string'),
      'namespace?': type('string'),
      'revision?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'wait?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'waitForJobs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'recreate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'timeout?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ReleaseReleaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsIdRegistries = os
  .route({
    method: 'GET',
    path: '/endpoints/{id}/registries',
    tags: ['endpoints'],
    summary: 'List Registries on environment',
    description:
      'List all registries based on the current user authorizations in current environment.\n**Access policy**: authenticated',
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'namespace?': type('string'),
    }),
  )
  .output(type(PortainerRegistrySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEndpointsIdRegistriesRegistryId = os
  .route({
    method: 'PUT',
    path: '/endpoints/{id}/registries/{registryId}',
    tags: ['endpoints'],
    summary: 'update registry access for environment',
    description: '**Access policy**: authenticated',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      registryId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Namespaces?': type('string[]'),
      'TeamAccessPolicies?': PortainerTeamAccessPoliciesSchema,
      'UserAccessPolicies?': PortainerUserAccessPoliciesSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEndpointsIdSettings = os
  .route({
    method: 'PUT',
    path: '/endpoints/{id}/settings',
    tags: ['endpoints'],
    summary: 'Update settings for an environment(endpoint)',
    description: 'Update settings for an environment(endpoint).\n**Access policy**: authenticated',
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'allowBindMountsForRegularUsers?': type('boolean').describe(
        'Whether non-administrator should be able to use bind mounts when creating containers',
      ),
      'allowContainerCapabilitiesForRegularUsers?': type('boolean').describe(
        'Whether non-administrator should be able to use container capabilities',
      ),
      'allowDeviceMappingForRegularUsers?': type('boolean').describe(
        'Whether non-administrator should be able to use device mapping',
      ),
      'allowHostNamespaceForRegularUsers?': type('boolean').describe(
        'Whether non-administrator should be able to use the host pid',
      ),
      'allowPrivilegedModeForRegularUsers?': type('boolean').describe(
        'Whether non-administrator should be able to use privileged mode when creating containers',
      ),
      'allowSecurityOptForRegularUsers?': type('boolean').describe(
        'Whether non-administrator should be able to use security-opt settings',
      ),
      'allowStackManagementForRegularUsers?': type('boolean').describe(
        'Whether non-administrator should be able to manage stacks',
      ),
      'allowSysctlSettingForRegularUsers?': type('boolean').describe(
        'Whether non-administrator should be able to use sysctl settings',
      ),
      'allowVolumeBrowserForRegularUsers?': type('boolean').describe(
        'Whether non-administrator should be able to browse volumes',
      ),
      'enableGPUManagement?': type('boolean'),
      'enableHostManagementFeatures?': type('boolean').describe(
        'Whether host management features are enabled',
      ),
      'gpus?': type(PortainerPairSchema).array(),
    }),
  )
  .output(PortainerEndpointSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEndpointsIdSnapshot = os
  .route({
    method: 'POST',
    path: '/endpoints/{id}/snapshot',
    tags: ['endpoints'],
    summary: 'Snapshots an environment(endpoint)',
    description: 'Snapshots an environment(endpoint)\n**Access policy**: administrator',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEndpointsDelete = os
  .route({
    method: 'POST',
    path: '/endpoints/delete',
    tags: ['endpoints'],
    summary: 'Remove multiple environments',
    description:
      'Remove multiple environments and optionally clean-up associated resources.\n**Access policy**: Administrator only.',
    successStatus: 204,
    successDescription: 'Environment(s) successfully deleted.',
  })
  .input(EndpointsEndpointDeleteBatchPayloadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEndpointsGlobalKey = os
  .route({
    method: 'POST',
    path: '/endpoints/global-key',
    tags: ['endpoints'],
    summary: 'Create or retrieve the endpoint for an EdgeID',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEndpointsRelations = os
  .route({
    method: 'PUT',
    path: '/endpoints/relations',
    tags: ['endpoints'],
    summary: 'Update relations for a list of environments',
    description:
      'Update relations for a list of environments\nEdge groups, tags and environment group can be updated.\n\n**Access policy**: administrator',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(EndpointsEndpointUpdateRelationsPayloadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEndpointsSnapshot = os
  .route({
    method: 'POST',
    path: '/endpoints/snapshot',
    tags: ['endpoints'],
    summary: 'Snapshot all environments(endpoints)',
    description: 'Snapshot all environments(endpoints)\n**Access policy**: administrator',
    successStatus: 204,
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEndpointsSummary = os
  .route({
    method: 'GET',
    path: '/endpoints/summary',
    tags: ['endpoints'],
    summary: 'Get environment summary counts',
    description:
      'Returns counts of environments by status (up, down) and ungrouped environments (unassigned), plus breakdowns by group, type, and health.\n**Access policy**: restricted',
    successDescription: 'Environment summary counts',
  })
  .output(EndpointsEnvironmentSummaryCountsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
