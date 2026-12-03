import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(
            Schema.Literals([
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
          order: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          groupIds: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          status: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          types: Schema.optionalKey(Schema.Array(Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7]))),
          platformTypes: Schema.optionalKey(Schema.Array(Schema.Literals([0, 1, 2, 3, 4]))),
          outdated: Schema.optionalKey(Schema.Boolean),
          excludeGroupIds: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          tagIds: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          tagsPartialMatch: Schema.optionalKey(Schema.Boolean),
          endpointIds: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          excludeIds: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          agentVersions: Schema.optionalKey(Schema.Array(Schema.String)),
          edgeAsync: Schema.optionalKey(Schema.Boolean),
          edgeDeviceUntrusted: Schema.optionalKey(Schema.Boolean),
          edgeCheckInPassedSeconds: Schema.optionalKey(Schema.Number),
          excludeSnapshots: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(Schema.String),
          edgeStackId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          edgeStackStatus: Schema.optionalKey(
            Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]),
          ),
          edgeGroupIds: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          excludeEdgeGroupIds: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PortainerEndpointSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpoints: t.procedure
    .output(Schema.toStandardSchemaV1(PortainerEndpointSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpoints: t.procedure
    .input(Schema.toStandardSchemaV1(EndpointsEndpointDeleteBatchPayloadSchema))
    .output(Schema.toStandardSchemaV1(EndpointsEndpointDeleteBatchPartialResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          excludeSnapshot: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortainerEndpointSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          AzureApplicationID: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Azure application ID',
              jsonSchemaExamples: ['eag7cdo9-o09l-9i83-9dO9-f0b23oe78db4'],
            }),
          ),
          AzureAuthenticationKey: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Azure authentication key',
              jsonSchemaExamples: ['cOrXoK/1D35w8YQ8nH1/8ZGwzz45JIYD5jxHKXEQknk='],
            }),
          ),
          AzureTenantID: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Azure tenant ID',
              jsonSchemaExamples: ['34ddc78d-4fel-2358-8cc1-df84c8o839f5'],
            }),
          ),
          EdgeCheckinInterval: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The check in interval for edge agent (in seconds)',
              jsonSchemaExamples: [5],
            }),
          ),
          Gpus: Schema.optionalKey(
            Schema.Array(PortainerPairSchema).annotate({ description: 'GPUs information' }),
          ),
          GroupID: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Group identifier',
              jsonSchemaExamples: [1],
            }),
          ),
          Kubernetes: Schema.optionalKey(
            PortainerKubernetesDataSchema.annotate({ description: 'Associated Kubernetes data' }),
          ),
          Name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name that will be used to identify this environment(endpoint)',
              jsonSchemaExamples: ['my-environment'],
            }),
          ),
          PublicURL: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'URL or IP address where exposed containers will be reachable.\\\nDefaults to URL if not specified',
              jsonSchemaExamples: ['docker.mydomain.tld:2375'],
            }),
          ),
          Status: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The status of the environment(endpoint) (1 - up, 2 - down)',
              jsonSchemaExamples: [1],
            }),
          ),
          TLS: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Require TLS to connect against this environment(endpoint)',
              jsonSchemaExamples: [true],
            }),
          ),
          TLSSkipClientVerify: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Skip client verification when using TLS',
              jsonSchemaExamples: [false],
            }),
          ),
          TLSSkipVerify: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Skip server verification when using TLS',
              jsonSchemaExamples: [false],
            }),
          ),
          TagIDs: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'List of tag identifiers to which this environment(endpoint) is associated',
              jsonSchemaExamples: [[1, 2]],
            }),
          ),
          TeamAccessPolicies: Schema.optionalKey(PortainerTeamAccessPoliciesSchema),
          URL: Schema.optionalKey(
            Schema.String.annotate({
              description: 'URL or IP address of a Docker host',
              jsonSchemaExamples: ['docker.mydomain.tld:2375'],
            }),
          ),
          UserAccessPolicies: Schema.optionalKey(PortainerUserAccessPoliciesSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortainerEndpointSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointsIdAssociation: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsIdDockerV2BrowsePut: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          volumeID: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsIdDockerhubRegistryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          registryId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndpointsDockerhubStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsIdEdgeJobsJobIDLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          jobID: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsIdEdgeStacksStackId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          stackId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EdgeStackPayloadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsIdEdgeStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointsIdForceupdateservice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          PullImage: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'PullImage if true will pull the image' }),
          ),
          ServiceID: Schema.optionalKey(
            Schema.String.annotate({ description: 'ServiceId to update' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SwarmServiceUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsIdKubernetesHelm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          namespace: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          selector: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ReleaseReleaseElementSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsIdKubernetesHelm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          dryRun: Schema.optionalKey(Schema.Boolean),
          atomic: Schema.optionalKey(Schema.Boolean),
          chart: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          repo: Schema.optionalKey(Schema.String),
          values: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReleaseReleaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsIdKubernetesHelmRelease: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          release: Schema.String,
          namespace: Schema.optionalKey(Schema.String),
          showResources: Schema.optionalKey(Schema.Boolean),
          revision: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReleaseReleaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEndpointsIdKubernetesHelmRelease: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          release: Schema.String,
          namespace: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsIdKubernetesHelmReleaseHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          release: Schema.String,
          namespace: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ReleaseReleaseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsIdKubernetesHelmReleaseRollback: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          release: Schema.String,
          namespace: Schema.optionalKey(Schema.String),
          revision: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          wait: Schema.optionalKey(Schema.Boolean),
          waitForJobs: Schema.optionalKey(Schema.Boolean),
          recreate: Schema.optionalKey(Schema.Boolean),
          force: Schema.optionalKey(Schema.Boolean),
          timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReleaseReleaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEndpointsIdRegistries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          namespace: Schema.optionalKey(Schema.String),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PortainerRegistrySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointsIdRegistriesRegistryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          registryId: Schema.Number.check(Schema.isInt()),
          Namespaces: Schema.optionalKey(Schema.Array(Schema.String)),
          TeamAccessPolicies: Schema.optionalKey(PortainerTeamAccessPoliciesSchema),
          UserAccessPolicies: Schema.optionalKey(PortainerUserAccessPoliciesSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEndpointsIdSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          allowBindMountsForRegularUsers: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether non-administrator should be able to use bind mounts when creating containers',
              jsonSchemaExamples: [false],
            }),
          ),
          allowContainerCapabilitiesForRegularUsers: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether non-administrator should be able to use container capabilities',
              jsonSchemaExamples: [true],
            }),
          ),
          allowDeviceMappingForRegularUsers: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether non-administrator should be able to use device mapping',
              jsonSchemaExamples: [true],
            }),
          ),
          allowHostNamespaceForRegularUsers: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether non-administrator should be able to use the host pid',
              jsonSchemaExamples: [true],
            }),
          ),
          allowPrivilegedModeForRegularUsers: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether non-administrator should be able to use privileged mode when creating containers',
              jsonSchemaExamples: [false],
            }),
          ),
          allowSecurityOptForRegularUsers: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether non-administrator should be able to use security-opt settings',
              jsonSchemaExamples: [true],
            }),
          ),
          allowStackManagementForRegularUsers: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether non-administrator should be able to manage stacks',
              jsonSchemaExamples: [true],
            }),
          ),
          allowSysctlSettingForRegularUsers: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether non-administrator should be able to use sysctl settings',
              jsonSchemaExamples: [true],
            }),
          ),
          allowVolumeBrowserForRegularUsers: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether non-administrator should be able to browse volumes',
              jsonSchemaExamples: [true],
            }),
          ),
          enableGPUManagement: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
          enableHostManagementFeatures: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether host management features are enabled',
              jsonSchemaExamples: [true],
            }),
          ),
          gpus: Schema.optionalKey(Schema.Array(PortainerPairSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortainerEndpointSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsIdSnapshot: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(EndpointsEndpointDeleteBatchPayloadSchema))
    .output(Schema.toStandardSchemaV1(EndpointsEndpointDeleteBatchPartialResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsGlobalKey: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putEndpointsRelations: t.procedure
    .input(Schema.toStandardSchemaV1(EndpointsEndpointUpdateRelationsPayloadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEndpointsSnapshot: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEndpointsSummary: t.procedure
    .output(Schema.toStandardSchemaV1(EndpointsEnvironmentSummaryCountsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
