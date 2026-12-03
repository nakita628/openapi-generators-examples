import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  EdgeStackPayloadSchema,
  EndpointsDockerhubStatusResponseSchema,
  EndpointsEndpointDeleteBatchPartialResponseSchema,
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

const t = initTRPC.create()

export const endpointsRouter = t.router({
  getEndpoints: t.procedure
    .input(
      v.partial(
        v.object({
          start: v.pipe(v.number(), v.integer()),
          limit: v.pipe(v.number(), v.integer()),
          sort: v.picklist([
            'Name',
            'Group',
            'Status',
            'LastCheckIn',
            'EdgeID',
            'PlatformType',
            'Health',
            'Id',
          ]),
          order: v.string(),
          search: v.string(),
          groupIds: v.array(v.pipe(v.number(), v.integer())),
          status: v.array(v.pipe(v.number(), v.integer())),
          types: v.array(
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
          platformTypes: v.array(
            v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
          ),
          outdated: v.boolean(),
          excludeGroupIds: v.array(v.pipe(v.number(), v.integer())),
          tagIds: v.array(v.pipe(v.number(), v.integer())),
          tagsPartialMatch: v.boolean(),
          endpointIds: v.array(v.pipe(v.number(), v.integer())),
          excludeIds: v.array(v.pipe(v.number(), v.integer())),
          agentVersions: v.array(v.string()),
          edgeAsync: v.boolean(),
          edgeDeviceUntrusted: v.boolean(),
          edgeCheckInPassedSeconds: v.number(),
          excludeSnapshots: v.boolean(),
          name: v.string(),
          edgeStackId: v.pipe(v.number(), v.integer()),
          edgeStackStatus: v.union([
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
          edgeGroupIds: v.array(v.pipe(v.number(), v.integer())),
          excludeEdgeGroupIds: v.array(v.pipe(v.number(), v.integer())),
        }),
      ),
    )
    .output(v.array(PortainerEndpointSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpoints: t.procedure.output(PortainerEndpointSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteEndpoints: t.procedure
    .input(EndpointsEndpointDeleteBatchPayloadSchema)
    .output(EndpointsEndpointDeleteBatchPartialResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsId: t.procedure
    .input(
      v.object({ id: v.pipe(v.number(), v.integer()), excludeSnapshot: v.optional(v.boolean()) }),
    )
    .output(PortainerEndpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointsIdAssociation: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsIdDockerV2BrowsePut: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()), volumeID: v.optional(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsIdDockerhubRegistryId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        registryId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(EndpointsDockerhubStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsIdEdgeJobsJobIDLogs: t.procedure
    .input(
      v.object({ id: v.pipe(v.number(), v.integer()), jobID: v.pipe(v.number(), v.integer()) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsIdEdgeStacksStackId: t.procedure
    .input(
      v.object({ id: v.pipe(v.number(), v.integer()), stackId: v.pipe(v.number(), v.integer()) }),
    )
    .output(EdgeStackPayloadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsIdEdgeStatus: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointsIdForceupdateservice: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        PullImage: v.optional(
          v.pipe(v.boolean(), v.description('PullImage if true will pull the image')),
        ),
        ServiceID: v.optional(v.pipe(v.string(), v.description('ServiceId to update'))),
      }),
    )
    .output(SwarmServiceUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsIdKubernetesHelm: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        namespace: v.optional(v.string()),
        filter: v.optional(v.string()),
        selector: v.optional(v.string()),
      }),
    )
    .output(v.array(ReleaseReleaseElementSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsIdKubernetesHelm: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        dryRun: v.optional(v.boolean()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsIdKubernetesHelmRelease: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        release: v.string(),
        namespace: v.optional(v.string()),
        showResources: v.optional(v.boolean()),
        revision: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(ReleaseReleaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointsIdKubernetesHelmRelease: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        release: v.string(),
        namespace: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsIdKubernetesHelmReleaseHistory: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        release: v.string(),
        namespace: v.optional(v.string()),
      }),
    )
    .output(v.array(ReleaseReleaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsIdKubernetesHelmReleaseRollback: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        release: v.string(),
        namespace: v.optional(v.string()),
        revision: v.optional(v.pipe(v.number(), v.integer())),
        wait: v.optional(v.boolean()),
        waitForJobs: v.optional(v.boolean()),
        recreate: v.optional(v.boolean()),
        force: v.optional(v.boolean()),
        timeout: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(ReleaseReleaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsIdRegistries: t.procedure
    .input(v.object({ namespace: v.optional(v.string()), id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(PortainerRegistrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointsIdRegistriesRegistryId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        registryId: v.pipe(v.number(), v.integer()),
        Namespaces: v.optional(v.array(v.string())),
        TeamAccessPolicies: v.optional(PortainerTeamAccessPoliciesSchema),
        UserAccessPolicies: v.optional(PortainerUserAccessPoliciesSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointsIdSettings: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsIdSnapshot: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsDelete: t.procedure
    .input(EndpointsEndpointDeleteBatchPayloadSchema)
    .output(EndpointsEndpointDeleteBatchPartialResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsGlobalKey: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putEndpointsRelations: t.procedure
    .input(EndpointsEndpointUpdateRelationsPayloadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsSnapshot: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEndpointsSummary: t.procedure
    .output(EndpointsEnvironmentSummaryCountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
