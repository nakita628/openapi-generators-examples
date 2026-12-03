import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(
        v.picklist([
          'Name',
          'Group',
          'Status',
          'LastCheckIn',
          'EdgeID',
          'PlatformType',
          'Health',
          'Id',
        ]),
      ),
      order: v.optional(v.string()),
      search: v.optional(v.string()),
      groupIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      types: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4, 5, 6, 7] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(0),
                v.literal(1),
                v.literal(2),
                v.literal(3),
                v.literal(4),
                v.literal(5),
                v.literal(6),
                v.literal(7),
              ]),
            ),
          ),
        ),
      ),
      platformTypes: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
            ),
          ),
        ),
      ),
      outdated: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      excludeGroupIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      tagIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      tagsPartialMatch: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      endpointIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      excludeIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      agentVersions: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      edgeAsync: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      edgeDeviceUntrusted: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      edgeCheckInPassedSeconds: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      excludeSnapshots: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      name: v.optional(v.string()),
      edgeStackId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      edgeStackStatus: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13] }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(2),
            v.literal(3),
            v.literal(4),
            v.literal(5),
            v.literal(6),
            v.literal(7),
            v.literal(8),
            v.literal(9),
            v.literal(10),
            v.literal(11),
            v.literal(12),
            v.literal(13),
          ]),
        ),
      ),
      edgeGroupIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      excludeEdgeGroupIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
    }),
  )
  .output(v.array(PortainerEndpointSchema))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      excludeSnapshot: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      AzureApplicationID: v.optional(
        v.pipe(
          v.string(),
          v.description('Azure application ID'),
          v.metadata({ examples: ['eag7cdo9-o09l-9i83-9dO9-f0b23oe78db4'] }),
        ),
      ),
      AzureAuthenticationKey: v.optional(
        v.pipe(
          v.string(),
          v.description('Azure authentication key'),
          v.metadata({ examples: ['cOrXoK/1D35w8YQ8nH1/8ZGwzz45JIYD5jxHKXEQknk='] }),
        ),
      ),
      AzureTenantID: v.optional(
        v.pipe(
          v.string(),
          v.description('Azure tenant ID'),
          v.metadata({ examples: ['34ddc78d-4fel-2358-8cc1-df84c8o839f5'] }),
        ),
      ),
      EdgeCheckinInterval: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The check in interval for edge agent (in seconds)'),
          v.metadata({ examples: [5] }),
        ),
      ),
      Gpus: v.optional(v.pipe(v.array(PortainerPairSchema), v.description('GPUs information'))),
      GroupID: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Group identifier'),
          v.metadata({ examples: [1] }),
        ),
      ),
      Kubernetes: v.optional(
        v.pipe(PortainerKubernetesDataSchema, v.description('Associated Kubernetes data')),
      ),
      Name: v.optional(
        v.pipe(
          v.string(),
          v.description('Name that will be used to identify this environment(endpoint)'),
          v.metadata({ examples: ['my-environment'] }),
        ),
      ),
      PublicURL: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'URL or IP address where exposed containers will be reachable.\\\nDefaults to URL if not specified',
          ),
          v.metadata({ examples: ['docker.mydomain.tld:2375'] }),
        ),
      ),
      Status: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The status of the environment(endpoint) (1 - up, 2 - down)'),
          v.metadata({ examples: [1] }),
        ),
      ),
      TLS: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Require TLS to connect against this environment(endpoint)'),
          v.metadata({ examples: [true] }),
        ),
      ),
      TLSSkipClientVerify: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Skip client verification when using TLS'),
          v.metadata({ examples: [false] }),
        ),
      ),
      TLSSkipVerify: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Skip server verification when using TLS'),
          v.metadata({ examples: [false] }),
        ),
      ),
      TagIDs: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description(
            'List of tag identifiers to which this environment(endpoint) is associated',
          ),
          v.metadata({ examples: [[1, 2]] }),
        ),
      ),
      TeamAccessPolicies: v.optional(PortainerTeamAccessPoliciesSchema),
      URL: v.optional(
        v.pipe(
          v.string(),
          v.description('URL or IP address of a Docker host'),
          v.metadata({ examples: ['docker.mydomain.tld:2375'] }),
        ),
      ),
      UserAccessPolicies: v.optional(PortainerUserAccessPoliciesSchema),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      volumeID: v.optional(v.string()),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      registryId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      jobID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      stackId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      PullImage: v.optional(
        v.pipe(v.boolean(), v.description('PullImage if true will pull the image')),
      ),
      ServiceID: v.optional(v.pipe(v.string(), v.description('ServiceId to update'))),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      namespace: v.optional(v.string()),
      filter: v.optional(v.string()),
      selector: v.optional(v.string()),
    }),
  )
  .output(v.array(ReleaseReleaseElementSchema))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      dryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      atomic: v.optional(v.boolean()),
      chart: v.optional(v.string()),
      name: v.optional(v.string()),
      namespace: v.optional(v.string()),
      repo: v.optional(v.string()),
      values: v.optional(v.string()),
      version: v.optional(v.string()),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      release: v.string(),
      namespace: v.optional(v.string()),
      showResources: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      revision: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      release: v.string(),
      namespace: v.optional(v.string()),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      release: v.string(),
      namespace: v.optional(v.string()),
    }),
  )
  .output(v.array(ReleaseReleaseSchema))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      release: v.string(),
      namespace: v.optional(v.string()),
      revision: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      wait: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      waitForJobs: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      recreate: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      force: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      timeout: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      namespace: v.optional(v.string()),
    }),
  )
  .output(v.array(PortainerRegistrySchema))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      registryId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      Namespaces: v.optional(v.array(v.string())),
      TeamAccessPolicies: v.optional(PortainerTeamAccessPoliciesSchema),
      UserAccessPolicies: v.optional(PortainerUserAccessPoliciesSchema),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      allowBindMountsForRegularUsers: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether non-administrator should be able to use bind mounts when creating containers',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      allowContainerCapabilitiesForRegularUsers: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether non-administrator should be able to use container capabilities'),
          v.metadata({ examples: [true] }),
        ),
      ),
      allowDeviceMappingForRegularUsers: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether non-administrator should be able to use device mapping'),
          v.metadata({ examples: [true] }),
        ),
      ),
      allowHostNamespaceForRegularUsers: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether non-administrator should be able to use the host pid'),
          v.metadata({ examples: [true] }),
        ),
      ),
      allowPrivilegedModeForRegularUsers: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether non-administrator should be able to use privileged mode when creating containers',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      allowSecurityOptForRegularUsers: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether non-administrator should be able to use security-opt settings'),
          v.metadata({ examples: [true] }),
        ),
      ),
      allowStackManagementForRegularUsers: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether non-administrator should be able to manage stacks'),
          v.metadata({ examples: [true] }),
        ),
      ),
      allowSysctlSettingForRegularUsers: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether non-administrator should be able to use sysctl settings'),
          v.metadata({ examples: [true] }),
        ),
      ),
      allowVolumeBrowserForRegularUsers: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether non-administrator should be able to browse volumes'),
          v.metadata({ examples: [true] }),
        ),
      ),
      enableGPUManagement: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      enableHostManagementFeatures: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether host management features are enabled'),
          v.metadata({ examples: [true] }),
        ),
      ),
      gpus: v.optional(v.array(PortainerPairSchema)),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
