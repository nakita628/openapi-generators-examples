import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        start: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        sort: z
          .enum([
            'Name',
            'Group',
            'Status',
            'LastCheckIn',
            'EdgeID',
            'PlatformType',
            'Health',
            'Id',
          ])
          .exactOptional(),
        order: z.string().exactOptional(),
        search: z.string().exactOptional(),
        groupIds: z.array(z.int()).exactOptional(),
        status: z.array(z.int()).exactOptional(),
        types: z
          .array(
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
          )
          .exactOptional(),
        platformTypes: z
          .array(z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3), z.literal(4)]))
          .exactOptional(),
        outdated: z.boolean().exactOptional(),
        excludeGroupIds: z.array(z.int()).exactOptional(),
        tagIds: z.array(z.int()).exactOptional(),
        tagsPartialMatch: z.boolean().exactOptional(),
        endpointIds: z.array(z.int()).exactOptional(),
        excludeIds: z.array(z.int()).exactOptional(),
        agentVersions: z.array(z.string()).exactOptional(),
        edgeAsync: z.boolean().exactOptional(),
        edgeDeviceUntrusted: z.boolean().exactOptional(),
        edgeCheckInPassedSeconds: z.number().exactOptional(),
        excludeSnapshots: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        edgeStackId: z.int().exactOptional(),
        edgeStackStatus: z
          .union([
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
          ])
          .exactOptional(),
        edgeGroupIds: z.array(z.int()).exactOptional(),
        excludeEdgeGroupIds: z.array(z.int()).exactOptional(),
      }),
    )
    .output(z.array(PortainerEndpointSchema))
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
    .input(z.object({ id: z.int(), excludeSnapshot: z.boolean().exactOptional() }))
    .output(PortainerEndpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointsId: t.procedure
    .input(
      z.object({
        id: z.int(),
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
        Gpus: z
          .array(PortainerPairSchema)
          .meta({ description: 'GPUs information' })
          .exactOptional(),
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
            description:
              'List of tag identifiers to which this environment(endpoint) is associated',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putEndpointsIdAssociation: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postEndpointsIdDockerV2BrowsePut: t.procedure
    .input(z.object({ id: z.int(), volumeID: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsIdDockerhubRegistryId: t.procedure
    .input(z.object({ id: z.int(), registryId: z.int() }))
    .output(EndpointsDockerhubStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsIdEdgeJobsJobIDLogs: t.procedure
    .input(z.object({ id: z.int(), jobID: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsIdEdgeStacksStackId: t.procedure
    .input(z.object({ id: z.int(), stackId: z.int() }))
    .output(EdgeStackPayloadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsIdEdgeStatus: t.procedure.input(z.object({ id: z.int() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putEndpointsIdForceupdateservice: t.procedure
    .input(
      z.object({
        id: z.int(),
        PullImage: z
          .boolean()
          .meta({ description: 'PullImage if true will pull the image' })
          .exactOptional(),
        ServiceID: z.string().meta({ description: 'ServiceId to update' }).exactOptional(),
      }),
    )
    .output(SwarmServiceUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsIdKubernetesHelm: t.procedure
    .input(
      z.object({
        id: z.int(),
        namespace: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        selector: z.string().exactOptional(),
      }),
    )
    .output(z.array(ReleaseReleaseElementSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsIdKubernetesHelm: t.procedure
    .input(
      z.object({
        id: z.int(),
        dryRun: z.boolean().exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsIdKubernetesHelmRelease: t.procedure
    .input(
      z.object({
        id: z.int(),
        release: z.string(),
        namespace: z.string().exactOptional(),
        showResources: z.boolean().exactOptional(),
        revision: z.int().exactOptional(),
      }),
    )
    .output(ReleaseReleaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointsIdKubernetesHelmRelease: t.procedure
    .input(z.object({ id: z.int(), release: z.string(), namespace: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsIdKubernetesHelmReleaseHistory: t.procedure
    .input(z.object({ id: z.int(), release: z.string(), namespace: z.string().exactOptional() }))
    .output(z.array(ReleaseReleaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsIdKubernetesHelmReleaseRollback: t.procedure
    .input(
      z.object({
        id: z.int(),
        release: z.string(),
        namespace: z.string().exactOptional(),
        revision: z.int().exactOptional(),
        wait: z.boolean().exactOptional(),
        waitForJobs: z.boolean().exactOptional(),
        recreate: z.boolean().exactOptional(),
        force: z.boolean().exactOptional(),
        timeout: z.int().exactOptional(),
      }),
    )
    .output(ReleaseReleaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsIdRegistries: t.procedure
    .input(z.object({ namespace: z.string().exactOptional(), id: z.int() }))
    .output(z.array(PortainerRegistrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointsIdRegistriesRegistryId: t.procedure
    .input(
      z.object({
        id: z.int(),
        registryId: z.int(),
        Namespaces: z.array(z.string()).exactOptional(),
        TeamAccessPolicies: PortainerTeamAccessPoliciesSchema.exactOptional(),
        UserAccessPolicies: PortainerUserAccessPoliciesSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointsIdSettings: t.procedure
    .input(
      z.object({
        id: z.int(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsIdSnapshot: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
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
