import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      sort: z
        .enum(['Name', 'Group', 'Status', 'LastCheckIn', 'EdgeID', 'PlatformType', 'Health', 'Id'])
        .exactOptional(),
      order: z.string().exactOptional(),
      search: z.string().exactOptional(),
      groupIds: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          ),
        )
        .exactOptional(),
      status: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          ),
        )
        .exactOptional(),
      types: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([
                  z.literal(0),
                  z.literal(1),
                  z.literal(2),
                  z.literal(3),
                  z.literal(4),
                  z.literal(5),
                  z.literal(6),
                  z.literal(7),
                ]),
              ),
            ),
          ),
        )
        .exactOptional(),
      platformTypes: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]),
              ),
            ),
          ),
        )
        .exactOptional(),
      outdated: z.stringbool().exactOptional(),
      excludeGroupIds: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          ),
        )
        .exactOptional(),
      tagIds: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          ),
        )
        .exactOptional(),
      tagsPartialMatch: z.stringbool().exactOptional(),
      endpointIds: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          ),
        )
        .exactOptional(),
      excludeIds: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          ),
        )
        .exactOptional(),
      agentVersions: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      edgeAsync: z.stringbool().exactOptional(),
      edgeDeviceUntrusted: z.stringbool().exactOptional(),
      edgeCheckInPassedSeconds: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      excludeSnapshots: z.stringbool().exactOptional(),
      name: z.string().exactOptional(),
      edgeStackId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      edgeStackStatus: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([
            z.literal(0),
            z.literal(1),
            z.literal(2),
            z.literal(3),
            z.literal(4),
            z.literal(5),
            z.literal(6),
            z.literal(7),
            z.literal(8),
            z.literal(9),
            z.literal(10),
            z.literal(11),
            z.literal(12),
            z.literal(13),
          ]),
        )
        .exactOptional(),
      edgeGroupIds: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          ),
        )
        .exactOptional(),
      excludeEdgeGroupIds: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(PortainerEndpointSchema))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      excludeSnapshot: z.stringbool().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      AzureApplicationID: z
        .string()
        .meta({
          description: 'Azure application ID',
          examples: ['eag7cdo9-o09l-9i83-9dO9-f0b23oe78db4'],
        })
        .exactOptional(),
      AzureAuthenticationKey: z
        .string()
        .meta({
          description: 'Azure authentication key',
          examples: ['cOrXoK/1D35w8YQ8nH1/8ZGwzz45JIYD5jxHKXEQknk='],
        })
        .exactOptional(),
      AzureTenantID: z
        .string()
        .meta({
          description: 'Azure tenant ID',
          examples: ['34ddc78d-4fel-2358-8cc1-df84c8o839f5'],
        })
        .exactOptional(),
      EdgeCheckinInterval: z
        .int()
        .meta({ description: 'The check in interval for edge agent (in seconds)', examples: [5] })
        .exactOptional(),
      Gpus: z.array(PortainerPairSchema).meta({ description: 'GPUs information' }).exactOptional(),
      GroupID: z
        .int()
        .meta({ description: 'Group identifier', examples: [1] })
        .exactOptional(),
      Kubernetes: PortainerKubernetesDataSchema.meta({
        description: 'Associated Kubernetes data',
      }).exactOptional(),
      Name: z
        .string()
        .meta({
          description: 'Name that will be used to identify this environment(endpoint)',
          examples: ['my-environment'],
        })
        .exactOptional(),
      PublicURL: z
        .string()
        .meta({
          description:
            'URL or IP address where exposed containers will be reachable.\\\nDefaults to URL if not specified',
          examples: ['docker.mydomain.tld:2375'],
        })
        .exactOptional(),
      Status: z
        .int()
        .meta({
          description: 'The status of the environment(endpoint) (1 - up, 2 - down)',
          examples: [1],
        })
        .exactOptional(),
      TLS: z
        .boolean()
        .meta({
          description: 'Require TLS to connect against this environment(endpoint)',
          examples: [true],
        })
        .exactOptional(),
      TLSSkipClientVerify: z
        .boolean()
        .meta({ description: 'Skip client verification when using TLS', examples: [false] })
        .exactOptional(),
      TLSSkipVerify: z
        .boolean()
        .meta({ description: 'Skip server verification when using TLS', examples: [false] })
        .exactOptional(),
      TagIDs: z
        .array(z.int())
        .meta({
          description: 'List of tag identifiers to which this environment(endpoint) is associated',
          examples: [[1, 2]],
        })
        .exactOptional(),
      TeamAccessPolicies: PortainerTeamAccessPoliciesSchema.exactOptional(),
      URL: z
        .string()
        .meta({
          description: 'URL or IP address of a Docker host',
          examples: ['docker.mydomain.tld:2375'],
        })
        .exactOptional(),
      UserAccessPolicies: PortainerUserAccessPoliciesSchema.exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      volumeID: z.string().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      registryId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      jobID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      stackId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      PullImage: z
        .boolean()
        .meta({ description: 'PullImage if true will pull the image' })
        .exactOptional(),
      ServiceID: z.string().meta({ description: 'ServiceId to update' }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      namespace: z.string().exactOptional(),
      filter: z.string().exactOptional(),
      selector: z.string().exactOptional(),
    }),
  )
  .output(z.array(ReleaseReleaseElementSchema))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      dryRun: z.stringbool().exactOptional(),
      atomic: z.boolean().exactOptional(),
      chart: z.string().exactOptional(),
      name: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      repo: z.string().exactOptional(),
      values: z.string().exactOptional(),
      version: z.string().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      release: z.string(),
      namespace: z.string().exactOptional(),
      showResources: z.stringbool().exactOptional(),
      revision: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      release: z.string(),
      namespace: z.string().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      release: z.string(),
      namespace: z.string().exactOptional(),
    }),
  )
  .output(z.array(ReleaseReleaseSchema))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      release: z.string(),
      namespace: z.string().exactOptional(),
      revision: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      wait: z.stringbool().exactOptional(),
      waitForJobs: z.stringbool().exactOptional(),
      recreate: z.stringbool().exactOptional(),
      force: z.stringbool().exactOptional(),
      timeout: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      namespace: z.string().exactOptional(),
    }),
  )
  .output(z.array(PortainerRegistrySchema))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      registryId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      Namespaces: z.array(z.string()).exactOptional(),
      TeamAccessPolicies: PortainerTeamAccessPoliciesSchema.exactOptional(),
      UserAccessPolicies: PortainerUserAccessPoliciesSchema.exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      allowBindMountsForRegularUsers: z
        .boolean()
        .meta({
          description:
            'Whether non-administrator should be able to use bind mounts when creating containers',
          examples: [false],
        })
        .exactOptional(),
      allowContainerCapabilitiesForRegularUsers: z
        .boolean()
        .meta({
          description: 'Whether non-administrator should be able to use container capabilities',
          examples: [true],
        })
        .exactOptional(),
      allowDeviceMappingForRegularUsers: z
        .boolean()
        .meta({
          description: 'Whether non-administrator should be able to use device mapping',
          examples: [true],
        })
        .exactOptional(),
      allowHostNamespaceForRegularUsers: z
        .boolean()
        .meta({
          description: 'Whether non-administrator should be able to use the host pid',
          examples: [true],
        })
        .exactOptional(),
      allowPrivilegedModeForRegularUsers: z
        .boolean()
        .meta({
          description:
            'Whether non-administrator should be able to use privileged mode when creating containers',
          examples: [false],
        })
        .exactOptional(),
      allowSecurityOptForRegularUsers: z
        .boolean()
        .meta({
          description: 'Whether non-administrator should be able to use security-opt settings',
          examples: [true],
        })
        .exactOptional(),
      allowStackManagementForRegularUsers: z
        .boolean()
        .meta({
          description: 'Whether non-administrator should be able to manage stacks',
          examples: [true],
        })
        .exactOptional(),
      allowSysctlSettingForRegularUsers: z
        .boolean()
        .meta({
          description: 'Whether non-administrator should be able to use sysctl settings',
          examples: [true],
        })
        .exactOptional(),
      allowVolumeBrowserForRegularUsers: z
        .boolean()
        .meta({
          description: 'Whether non-administrator should be able to browse volumes',
          examples: [true],
        })
        .exactOptional(),
      enableGPUManagement: z
        .boolean()
        .meta({ examples: [false] })
        .exactOptional(),
      enableHostManagementFeatures: z
        .boolean()
        .meta({ description: 'Whether host management features are enabled', examples: [true] })
        .exactOptional(),
      gpus: z.array(PortainerPairSchema).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
