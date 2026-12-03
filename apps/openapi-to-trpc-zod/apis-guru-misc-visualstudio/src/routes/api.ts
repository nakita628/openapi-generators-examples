import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AgentResponseSchema,
  AzureLocationSchema,
  BillSummarySchema,
  BillableOwnerBodySchema,
  ChangeResourceDeletionRequestBodySchema,
  CloudEnvironmentResultSchema,
  CloudEnvironmentStateSchema,
  ConnectionInfoBodySchema,
  CreatePrebuildTemplateBodySchema,
  CreateTemplateResultSchema,
  DelegateIdentitySchema,
  DeletePrebuildTemplatesBodySchema,
  DomainUserCredentialsSchema,
  EnvironmentRegistrationCallbackPayloadBodySchema,
  EnvironmentStateChangeSchema,
  ExperimentalFeaturesBodySchema,
  FailoverDetailsSchema,
  HeartBeatBodySchema,
  HotPoolSettingsSchema,
  IdentityBodySchema,
  LocationInfoResultSchema,
  LocationsResultSchema,
  NetmonCorrelationDataBodySchema,
  NetworkSettingsResourcePropertiesSchema,
  NetworkSettingsResourceSchema,
  PersonalizationInfoBodySchema,
  PlanResourceIdentitySchema,
  PlanResourcePropertiesSchema,
  PlanResourceSchema,
  PoolDefinitionInputSchema,
  PoolGroupResultSchema,
  PoolResultSchema,
  PoolSettingsBodySchema,
  PoolStatusResponseBodySchema,
  PrebuildEnvironmentOptionsSchema,
  PrebuildReadinessResultSchema,
  PrebuildTemplateInfoResultSchema,
  PrivacyEnumSchema,
  RPSubscriptionPropertiesSchema,
  RefreshProfileTelemetryPropertiesRequestSchema,
  RefreshProfileTelemetryPropertiesResponseSchema,
  ReplayBillRequestBodySchema,
  RuntimeConstraintsBodySchema,
  ScopedSecretResultBodySchema,
  SecretDataBodySchema,
  SecretFilterBodySchema,
  SecretScopeSchema,
  SecretTypeSchema,
  SeedInfoBodySchema,
  StorageTypeSchema,
  SystemConfigurationResponseSchema,
  TelemetryDataSchema,
  TenantInfoResultSchema,
  TunnelPortInfoResultSchema,
  TunnelTypeSchema,
  UnderInvestigationResponseBodySchema,
  UnfilteredCloudEnvironmentResultSchema,
  UpdatePrebuildTemplateVersionsBodySchema,
  UserIdentitySchema,
  VMResultSchema,
  VMSpecsSchema,
  VmLogsUploadInfoSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiV1AgentTelemetry: t.procedure.input(z.array(TelemetryDataSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1AgentTelemetryStandalone: t.procedure
    .input(z.array(TelemetryDataSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AgentsFamily: t.procedure
    .input(z.object({ family: z.string() }))
    .output(AgentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Environments: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        planId: z.string().exactOptional(),
        deleted: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.array(CloudEnvironmentResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Environments: t.procedure
    .input(
      z.object({
        access: z.boolean().exactOptional(),
        analyticsTrackingId: z.string().nullable().exactOptional(),
        autoShutdownDelayMinutes: z.int32().exactOptional(),
        billableOwner: BillableOwnerBodySchema.exactOptional(),
        connection: ConnectionInfoBodySchema.exactOptional(),
        containerImage: z.string().nullable().exactOptional(),
        createAsPrebuild: z.boolean().exactOptional(),
        devContainerJson: z.string().nullable().exactOptional(),
        devContainerPath: z.string().nullable().exactOptional(),
        experimentalFeatures: ExperimentalFeaturesBodySchema.exactOptional(),
        features: z.record(z.string(), z.string().nullable()).nullable().exactOptional(),
        friendlyName: z.string(),
        gitHubApiUrl: z.string().nullable().exactOptional(),
        gitHubAppUrl: z.string().nullable().exactOptional(),
        gitHubPfsAuthEndpoint: z.string().nullable().exactOptional(),
        githubEnvironmentEndpoint: z.string().nullable().exactOptional(),
        hasDevcontainerJson: z.boolean().exactOptional(),
        identity: IdentityBodySchema.exactOptional(),
        label: z.string().nullable().exactOptional(),
        location: z.string().nullable().meta({ deprecated: true }).exactOptional(),
        netmonCorrelationData: NetmonCorrelationDataBodySchema.exactOptional(),
        personalization: PersonalizationInfoBodySchema.exactOptional(),
        planId: z.string().nullable().exactOptional(),
        platform: z.string().nullable().meta({ deprecated: true }).exactOptional(),
        runtimeConstraints: RuntimeConstraintsBodySchema.exactOptional(),
        secrets: z.array(SecretDataBodySchema).nullable().exactOptional(),
        seed: SeedInfoBodySchema.exactOptional(),
        skuName: z.string().nullable().exactOptional(),
        testAccount: z.boolean().exactOptional(),
        type: z.string(),
        userTier: z.string().nullable().exactOptional(),
        workingDirectory: z.string().nullable().exactOptional(),
      }),
    )
    .output(CloudEnvironmentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EnvironmentsEnvironmentId: t.procedure
    .input(
      z.object({
        environmentId: z.uuid(),
        connect: z.boolean().exactOptional(),
        pfConnect: z.boolean().exactOptional(),
        deleted: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(CloudEnvironmentResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1EnvironmentsEnvironmentId: t.procedure
    .input(z.object({ environmentId: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1EnvironmentsEnvironmentId: t.procedure
    .input(
      z.object({
        environmentId: z.string(),
        autoShutdownDelayMinutes: z.int32().nullable().exactOptional(),
        failoverDetails: FailoverDetailsSchema.exactOptional(),
        friendlyName: z.string().nullable().exactOptional(),
        planAccessToken: z.string().nullable().exactOptional(),
        planId: z.string().nullable().exactOptional(),
        skuName: z.string().nullable().exactOptional(),
      }),
    )
    .output(CloudEnvironmentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EnvironmentsEnvironmentIdCallback: t.procedure
    .input(
      z.object({
        environmentId: z.string(),
        payload: EnvironmentRegistrationCallbackPayloadBodySchema.exactOptional(),
        type: z.string(),
      }),
    )
    .output(CloudEnvironmentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EnvironmentsEnvironmentIdArchive: t.procedure
    .input(z.object({ environmentId: z.uuid() }))
    .output(UnfilteredCloudEnvironmentResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EnvironmentsEnvironmentIdArchive: t.procedure
    .input(z.object({ environmentId: z.uuid() }))
    .output(CloudEnvironmentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EnvironmentsEnvironmentIdExport: t.procedure
    .input(z.object({ environmentId: z.uuid() }))
    .output(CloudEnvironmentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1EnvironmentsEnvironmentIdFolder: t.procedure
    .input(
      z.object({
        environmentId: z.string(),
        recentFolderPaths: z.array(z.string()).nullable().exactOptional(),
      }),
    )
    .output(CloudEnvironmentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EnvironmentsEnvironmentIdHeartbeattoken: t.procedure
    .input(z.object({ environmentId: z.string() }))
    .output(CloudEnvironmentResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EnvironmentsEnvironmentIdNotify: t.procedure
    .input(
      z.object({
        environmentId: z.uuid(),
        details: z.string().nullable().exactOptional(),
        displayMode: z.string().nullable().exactOptional(),
        message: z.string().nullable().exactOptional(),
        modal: z.boolean().exactOptional(),
      }),
    )
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EnvironmentsEnvironmentIdPortsPort: t.procedure
    .input(
      z.object({
        environmentId: z.string(),
        port: z.int32().min(1).max(65535),
        privacy: PrivacyEnumSchema.exactOptional(),
        tunnelType: TunnelTypeSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1EnvironmentsEnvironmentIdPortsPort: t.procedure
    .input(z.object({ environmentId: z.string(), port: z.int32().min(1).max(65535) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1EnvironmentsEnvironmentIdRestore: t.procedure
    .input(z.object({ environmentId: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EnvironmentsEnvironmentIdSecrets: t.procedure
    .input(
      z.object({
        environmentId: z.uuid(),
        secrets: z.array(SecretDataBodySchema).nullable().exactOptional(),
      }),
    )
    .output(CloudEnvironmentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EnvironmentsEnvironmentIdShutdown: t.procedure
    .input(z.object({ environmentId: z.uuid() }))
    .output(CloudEnvironmentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EnvironmentsEnvironmentIdStart: t.procedure
    .input(z.object({ environmentId: z.uuid(), access: z.boolean().exactOptional() }))
    .output(CloudEnvironmentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EnvironmentsEnvironmentIdState: t.procedure
    .input(z.object({ environmentId: z.uuid() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EnvironmentsEnvironmentIdUpdates: t.procedure
    .input(z.object({ environmentId: z.string() }))
    .output(CloudEnvironmentResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GenevaActionsBillingResend: t.procedure
    .input(ReplayBillRequestBodySchema)
    .output(BillSummarySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GenevaActionsBillingEnvironmentId: t.procedure
    .input(
      z.object({
        environmentId: z.uuid(),
        startTime: z.string().exactOptional(),
        endTime: z.string().exactOptional(),
      }),
    )
    .output(BillSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GenevaActionsBillingEnvironmentIdStateChanges: t.procedure
    .input(z.object({ environmentId: z.uuid() }))
    .output(EnvironmentStateChangeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GenevaActionsBillingEnvironmentIdStateChanges: t.procedure
    .input(
      z.object({
        environmentId: z.uuid(),
        newValue: CloudEnvironmentStateSchema.exactOptional(),
        oldValue: CloudEnvironmentStateSchema.exactOptional(),
        time: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      }),
    )
    .output(EnvironmentStateChangeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GenevaActionsConfigurationTarget: t.procedure
    .input(
      z.object({
        target: z.string(),
        comment: z.string().nullable().exactOptional(),
        key: z.string().nullable().exactOptional(),
        value: z.string().nullable().exactOptional(),
      }),
    )
    .output(SystemConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GenevaActionsConfigurationTargetKey: t.procedure
    .input(z.object({ target: z.string(), key: z.string() }))
    .output(SystemConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1GenevaActionsConfigurationTargetKey: t.procedure
    .input(z.object({ target: z.string(), key: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GenevaActionsEnvironmentsEnvironmentId: t.procedure
    .input(z.object({ environmentId: z.string() }))
    .output(CloudEnvironmentResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1GenevaActionsEnvironmentsEnvironmentId: t.procedure
    .input(z.object({ environmentId: z.uuid(), deletionType: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1GenevaActionsEnvironmentsEnvironmentIdArchive: t.procedure
    .input(z.object({ environmentId: z.uuid() }))
    .output(CloudEnvironmentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GenevaActionsEnvironmentsEnvironmentIdArchivedStorageSasTargetBlob: t.procedure
    .input(z.object({ environmentId: z.string(), targetBlob: z.string() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1GenevaActionsEnvironmentsEnvironmentIdShutdown: t.procedure
    .input(z.object({ environmentId: z.uuid() }))
    .output(CloudEnvironmentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GenevaActionsEnvironmentsEnvironmentIdUploadRunningVmLogs: t.procedure
    .input(z.object({ environmentId: z.string() }))
    .output(VmLogsUploadInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GenevaActionsPoolsChangeResourceDeletionSetting: t.procedure
    .input(ChangeResourceDeletionRequestBodySchema)
    .output(SystemConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GenevaActionsPoolsPoolCodeRotatePool: t.procedure
    .input(z.object({ poolCode: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GenevaActionsPoolsTarget: t.procedure
    .input(
      z.object({
        target: z.string(),
        comment: z.string().nullable().exactOptional(),
        maxTargetCount: z.string().nullable().exactOptional(),
        minTargetCount: z.string().nullable().exactOptional(),
        poolCode: z.string().nullable().exactOptional(),
        poolType: z.string().nullable().exactOptional(),
        region: z.string().nullable().exactOptional(),
        targetCount: z.string().nullable().exactOptional(),
      }),
    )
    .output(SystemConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GenevaActionsPrebuildsPoolsCreateorupdatesettings: t.procedure
    .input(PoolSettingsBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GenevaActionsPrebuildsPoolsDelete: t.procedure
    .input(PoolSettingsBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GenevaActionsPrivacyRefreshProfileTelemetryProperties: t.procedure
    .input(RefreshProfileTelemetryPropertiesRequestSchema)
    .output(RefreshProfileTelemetryPropertiesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GenevaActionsResourcesResourceIdUnderInvestigation: t.procedure
    .input(z.object({ resourceId: z.string() }))
    .output(UnderInvestigationResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GenevaActionsVnetPoolDefinitions: t.procedure
    .input(PoolDefinitionInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1GenevaActionsVnetPoolDefinitions: t.procedure
    .input(PoolDefinitionInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1HeartBeat: t.procedure.input(HeartBeatBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Locations: t.procedure.output(LocationsResultSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1LocationsLocation: t.procedure
    .input(z.object({ location: z.string(), planId: z.string().exactOptional() }))
    .output(LocationInfoResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1PrebuildsPoolsPoolIdInstances: t.procedure
    .input(
      z.object({
        poolId: z.string(),
        environmentOptions: PrebuildEnvironmentOptionsSchema.exactOptional(),
        secrets: z.array(SecretDataBodySchema).nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PrebuildsPoolsPoolIdInstances: t.procedure
    .input(
      z.object({
        poolId: z.string(),
        environmentOptions: PrebuildEnvironmentOptionsSchema.exactOptional(),
        secrets: z.array(SecretDataBodySchema).nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PrebuildsTemplateEnvironmentId: t.procedure
    .input(z.object({ environmentId: z.uuid() }))
    .output(PrebuildTemplateInfoResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PrebuildsTemplatesRepoRepoIdBranchBranchNameHashPrebuildHashLocationLocationSkus:
    t.procedure
      .input(
        z.object({
          repoId: z.string(),
          branchName: z.string(),
          prebuildHash: z.string(),
          location: z.string(),
          storageType: StorageTypeSchema.exactOptional(),
        }),
      )
      .output(PrebuildReadinessResultSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV1Sas: t.procedure.output(z.array(ScopedSecretResultBodySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Secrets: t.procedure
    .input(z.object({ planId: z.string().exactOptional() }))
    .output(z.array(ScopedSecretResultBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Secrets: t.procedure
    .input(
      z.object({
        planId: z.string().exactOptional(),
        filters: z.array(SecretFilterBodySchema).nullable().exactOptional(),
        notes: z.string().min(0).max(200).nullable().exactOptional(),
        scope: SecretScopeSchema.exactOptional(),
        secretName: z
          .string()
          .regex(/^(?!CLOUDENV.*$)[a-zA-Z_][a-zA-Z0-9_]{0,199}$/)
          .nullable()
          .exactOptional(),
        type: SecretTypeSchema.exactOptional(),
        value: z.string().min(1).max(65536).nullable().exactOptional(),
      }),
    )
    .output(ScopedSecretResultBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SecretsSecretId: t.procedure
    .input(
      z.object({
        planId: z.string().exactOptional(),
        secretId: z.uuid(),
        filters: z.array(SecretFilterBodySchema).nullable().exactOptional(),
        notes: z.string().min(0).max(200).nullable().exactOptional(),
        scope: SecretScopeSchema.exactOptional(),
        secretName: z
          .string()
          .regex(/^(?!CLOUDENV.*$)[a-zA-Z_][a-zA-Z0-9_]{0,199}$/)
          .nullable()
          .exactOptional(),
        value: z.string().min(1).max(65536).nullable().exactOptional(),
      }),
    )
    .output(ScopedSecretResultBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SecretsSecretId: t.procedure
    .input(
      z.object({
        planId: z.string().exactOptional(),
        scope: SecretScopeSchema.exactOptional(),
        secretId: z.uuid(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TenantTenantId: t.procedure
    .input(z.object({ tenantId: z.uuid() }))
    .output(TenantInfoResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TenantTenantId: t.procedure.input(z.object({ tenantId: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1TenantTenantId: t.procedure.input(z.object({ tenantId: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1TokensPlansPlanNameDeleteAllCodespaces: t.procedure
    .input(
      z.object({
        planName: z.string(),
        expiration: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TokensPlansPlanNameReadAllCodespaces: t.procedure
    .input(
      z.object({
        planName: z.string(),
        expiration: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TokensPlansPlanNameWriteCodespaces: t.procedure
    .input(
      z.object({
        planName: z.string(),
        expiration: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TokensPlansPlanNameWriteDelegates: t.procedure
    .input(
      z.object({
        planName: z.string(),
        environmentIds: z.array(z.string()).nullable().exactOptional(),
        expiration: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        identity: DelegateIdentitySchema.exactOptional(),
        portNumbers: z.array(z.int32()).nullable().exactOptional(),
        scope: z.string().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceName:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          providerNamespace: z.string(),
          resourceName: z.string(),
          id: z.string().nullable().exactOptional(),
          identity: PlanResourceIdentitySchema.exactOptional(),
          location: z.string().nullable().exactOptional(),
          name: z.string().nullable().exactOptional(),
          properties: PlanResourcePropertiesSchema.exactOptional(),
          provisioningState: z.string().nullable().exactOptional(),
          tags: z.record(z.string(), z.string()).nullable().exactOptional(),
          type: z.string().nullable().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameDeleteAllCodespaces:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          providerNamespace: z.string(),
          resourceName: z.string(),
          expiration: z.iso.datetime({ offset: true }).exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameDeleteAllEnvironments:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          providerNamespace: z.string(),
          resourceName: z.string(),
          expiration: z.iso.datetime({ offset: true }).exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameReadAllCodespaces:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          providerNamespace: z.string(),
          resourceName: z.string(),
          expiration: z.iso.datetime({ offset: true }).exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameReadAllEnvironments:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          providerNamespace: z.string(),
          resourceName: z.string(),
          expiration: z.iso.datetime({ offset: true }).exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteCodespaces:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          providerNamespace: z.string(),
          resourceName: z.string(),
          expiration: z.iso.datetime({ offset: true }).exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteDelegates:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          providerNamespace: z.string(),
          resourceName: z.string(),
          environmentIds: z.array(z.string()).nullable().exactOptional(),
          expiration: z.iso.datetime({ offset: true }).nullable().exactOptional(),
          identity: DelegateIdentitySchema.exactOptional(),
          portNumbers: z.array(z.int32()).nullable().exactOptional(),
          scope: z.string().nullable().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteEnvironments:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          providerNamespace: z.string(),
          resourceName: z.string(),
          expiration: z.iso.datetime({ offset: true }).exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV1TunnelEnvironmentIdPortInfo: t.procedure
    .input(z.object({ environmentId: z.uuid(), portNumber: z.int32().exactOptional() }))
    .output(TunnelPortInfoResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UserSubscriptions: t.procedure
    .input(z.object({ email: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UserSubscriptions: t.procedure
    .input(z.object({ email: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PoolsDefault: t.procedure
    .input(z.object({ skuName: z.array(z.string()).exactOptional() }))
    .output(z.array(PoolStatusResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SubscriptionsSubscriptionIdProvidersGitHubNetworkResourceTypeSubscriptionLifeCycleNotification:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceType: z.string(),
          properties: RPSubscriptionPropertiesSchema.exactOptional(),
          registrationDate: z.iso.datetime({ offset: true }).exactOptional(),
          state: z.string().nullable().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdProvidersGitHubNetworkResourceTypeResourceReadBegin:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceType: z.string(),
          value: z.array(NetworkSettingsResourceSchema).nullable().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putApiV1SubscriptionsSubscriptionIdProvidersMicrosoftCodespacesPlansSubscriptionLifeCycleNotification:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          properties: RPSubscriptionPropertiesSchema.exactOptional(),
          registrationDate: z.iso.datetime({ offset: true }).exactOptional(),
          state: z.string().nullable().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdProvidersMicrosoftCodespacesPlansResourceReadBegin:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          value: z.array(PlanResourceSchema).nullable().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putApiV1SubscriptionsSubscriptionIdProvidersMicrosoftVSOnlinePlansSubscriptionLifeCycleNotification:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          properties: RPSubscriptionPropertiesSchema.exactOptional(),
          registrationDate: z.iso.datetime({ offset: true }).exactOptional(),
          state: z.string().nullable().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdProvidersMicrosoftVSOnlinePlansResourceReadBegin: t.procedure
    .input(
      z.object({
        subscriptionId: z.string(),
        value: z.array(PlanResourceSchema).nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceReadBegin:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceType: z.string(),
          value: z.array(NetworkSettingsResourceSchema).nullable().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceName:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceType: z.string(),
          resourceName: z.string(),
          id: z.string().nullable().exactOptional(),
          location: z.string().nullable().exactOptional(),
          name: z.string().nullable().exactOptional(),
          properties: NetworkSettingsResourcePropertiesSchema.exactOptional(),
          provisioningState: z.string().nullable().exactOptional(),
          tags: z.record(z.string(), z.string()).nullable().exactOptional(),
          type: z.string().nullable().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceName:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceType: z.string(),
          resourceName: z.string(),
          id: z.string().nullable().exactOptional(),
          location: z.string().nullable().exactOptional(),
          name: z.string().nullable().exactOptional(),
          properties: NetworkSettingsResourcePropertiesSchema.exactOptional(),
          provisioningState: z.string().nullable().exactOptional(),
          tags: z.record(z.string(), z.string()).nullable().exactOptional(),
          type: z.string().nullable().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceName:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceType: z.string(),
          resourceName: z.string(),
          id: z.string().nullable().exactOptional(),
          location: z.string().nullable().exactOptional(),
          name: z.string().nullable().exactOptional(),
          properties: NetworkSettingsResourcePropertiesSchema.exactOptional(),
          provisioningState: z.string().nullable().exactOptional(),
          tags: z.record(z.string(), z.string()).nullable().exactOptional(),
          type: z.string().nullable().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceCreationCompleted:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceType: z.string(),
          resourceName: z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceCreationValidate:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceType: z.string(),
          resourceName: z.string(),
          id: z.string().nullable().exactOptional(),
          location: z.string().nullable().exactOptional(),
          name: z.string().nullable().exactOptional(),
          properties: NetworkSettingsResourcePropertiesSchema.exactOptional(),
          provisioningState: z.string().nullable().exactOptional(),
          tags: z.record(z.string(), z.string()).nullable().exactOptional(),
          type: z.string().nullable().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceDeletionCompleted:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceType: z.string(),
          resourceName: z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceDeletionValidate:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceType: z.string(),
          resourceName: z.string(),
          id: z.string().nullable().exactOptional(),
          location: z.string().nullable().exactOptional(),
          name: z.string().nullable().exactOptional(),
          properties: NetworkSettingsResourcePropertiesSchema.exactOptional(),
          provisioningState: z.string().nullable().exactOptional(),
          tags: z.record(z.string(), z.string()).nullable().exactOptional(),
          type: z.string().nullable().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourcePatchCompleted:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceType: z.string(),
          resourceName: z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourcePatchValidate:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceType: z.string(),
          resourceName: z.string(),
          id: z.string().nullable().exactOptional(),
          location: z.string().nullable().exactOptional(),
          name: z.string().nullable().exactOptional(),
          properties: NetworkSettingsResourcePropertiesSchema.exactOptional(),
          provisioningState: z.string().nullable().exactOptional(),
          tags: z.record(z.string(), z.string()).nullable().exactOptional(),
          type: z.string().nullable().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceReadBegin:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceType: z.string(),
          resourceName: z.string(),
          id: z.string().nullable().exactOptional(),
          location: z.string().nullable().exactOptional(),
          name: z.string().nullable().exactOptional(),
          properties: NetworkSettingsResourcePropertiesSchema.exactOptional(),
          provisioningState: z.string().nullable().exactOptional(),
          tags: z.record(z.string(), z.string()).nullable().exactOptional(),
          type: z.string().nullable().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceReadBegin:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          value: z.array(PlanResourceSchema).nullable().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceName:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
          id: z.string().nullable().exactOptional(),
          identity: PlanResourceIdentitySchema.exactOptional(),
          location: z.string().nullable().exactOptional(),
          name: z.string().nullable().exactOptional(),
          properties: PlanResourcePropertiesSchema.exactOptional(),
          provisioningState: z.string().nullable().exactOptional(),
          tags: z.record(z.string(), z.string()).nullable().exactOptional(),
          type: z.string().nullable().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteAllCodespaces:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
          expiration: z.iso.datetime({ offset: true }).exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteAllEnvironments:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
          expiration: z.iso.datetime({ offset: true }).exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadAllCodespaces:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
          expiration: z.iso.datetime({ offset: true }).exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadAllEnvironments:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
          expiration: z.iso.datetime({ offset: true }).exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadDelegates:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceCreationCompleted:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceCreationValidate:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
          id: z.string().nullable().exactOptional(),
          identity: PlanResourceIdentitySchema.exactOptional(),
          location: z.string().nullable().exactOptional(),
          name: z.string().nullable().exactOptional(),
          properties: PlanResourcePropertiesSchema.exactOptional(),
          provisioningState: z.string().nullable().exactOptional(),
          tags: z.record(z.string(), z.string()).nullable().exactOptional(),
          type: z.string().nullable().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceDeletionValidate:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourcePatchCompleted:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
          identity: PlanResourceIdentitySchema.exactOptional(),
          properties: PlanResourcePropertiesSchema.exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourcePatchValidate:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
          identity: PlanResourceIdentitySchema.exactOptional(),
          properties: PlanResourcePropertiesSchema.exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceReadBegin:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
          id: z.string().nullable().exactOptional(),
          identity: PlanResourceIdentitySchema.exactOptional(),
          location: z.string().nullable().exactOptional(),
          name: z.string().nullable().exactOptional(),
          properties: PlanResourcePropertiesSchema.exactOptional(),
          provisioningState: z.string().nullable().exactOptional(),
          tags: z.record(z.string(), z.string()).nullable().exactOptional(),
          type: z.string().nullable().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteCodespaces:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
          expiration: z.iso.datetime({ offset: true }).exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteDelegates:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
          environmentIds: z.array(z.string()).nullable().exactOptional(),
          expiration: z.iso.datetime({ offset: true }).nullable().exactOptional(),
          identity: DelegateIdentitySchema.exactOptional(),
          portNumbers: z.array(z.int32()).nullable().exactOptional(),
          scope: z.string().nullable().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteEnvironments:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
          expiration: z.iso.datetime({ offset: true }).exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceReadBegin:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          value: z.array(PlanResourceSchema).nullable().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceName:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
          id: z.string().nullable().exactOptional(),
          identity: PlanResourceIdentitySchema.exactOptional(),
          location: z.string().nullable().exactOptional(),
          name: z.string().nullable().exactOptional(),
          properties: PlanResourcePropertiesSchema.exactOptional(),
          provisioningState: z.string().nullable().exactOptional(),
          tags: z.record(z.string(), z.string()).nullable().exactOptional(),
          type: z.string().nullable().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteAllCodespaces:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
          expiration: z.iso.datetime({ offset: true }).exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteAllEnvironments:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
          expiration: z.iso.datetime({ offset: true }).exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadAllCodespaces:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
          expiration: z.iso.datetime({ offset: true }).exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadAllEnvironments:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
          expiration: z.iso.datetime({ offset: true }).exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadDelegates:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceCreationCompleted:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceCreationValidate:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
          id: z.string().nullable().exactOptional(),
          identity: PlanResourceIdentitySchema.exactOptional(),
          location: z.string().nullable().exactOptional(),
          name: z.string().nullable().exactOptional(),
          properties: PlanResourcePropertiesSchema.exactOptional(),
          provisioningState: z.string().nullable().exactOptional(),
          tags: z.record(z.string(), z.string()).nullable().exactOptional(),
          type: z.string().nullable().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceDeletionValidate:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourcePatchCompleted:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
          identity: PlanResourceIdentitySchema.exactOptional(),
          properties: PlanResourcePropertiesSchema.exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourcePatchValidate:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
          identity: PlanResourceIdentitySchema.exactOptional(),
          properties: PlanResourcePropertiesSchema.exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceReadBegin:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
          id: z.string().nullable().exactOptional(),
          identity: PlanResourceIdentitySchema.exactOptional(),
          location: z.string().nullable().exactOptional(),
          name: z.string().nullable().exactOptional(),
          properties: PlanResourcePropertiesSchema.exactOptional(),
          provisioningState: z.string().nullable().exactOptional(),
          tags: z.record(z.string(), z.string()).nullable().exactOptional(),
          type: z.string().nullable().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteCodespaces:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
          expiration: z.iso.datetime({ offset: true }).exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteDelegates:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
          environmentIds: z.array(z.string()).nullable().exactOptional(),
          expiration: z.iso.datetime({ offset: true }).nullable().exactOptional(),
          identity: DelegateIdentitySchema.exactOptional(),
          portNumbers: z.array(z.int32()).nullable().exactOptional(),
          scope: z.string().nullable().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteEnvironments:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
          expiration: z.iso.datetime({ offset: true }).exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteDelegates:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteDelegates:
    t.procedure
      .input(
        z.object({
          subscriptionId: z.string(),
          resourceGroup: z.string(),
          resourceName: z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV1TenantTenantIdPoolPoolName: t.procedure
    .input(z.object({ tenantId: z.uuid(), poolName: z.string() }))
    .output(PoolResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TenantTenantIdPoolPoolName: t.procedure
    .input(
      z.object({
        tenantId: z.uuid(),
        poolName: z.string(),
        domainUserCredentials: DomainUserCredentialsSchema.exactOptional(),
        hotPoolSettings: HotPoolSettingsSchema.exactOptional(),
        poolGroupName: z.string(),
        tags: z.record(z.string(), z.string()).nullable().exactOptional(),
        userGroupName: z.string().nullable().exactOptional(),
        vmSpecs: VMSpecsSchema,
      }),
    )
    .output(PoolResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TenantTenantIdPoolPoolName: t.procedure
    .input(z.object({ tenantId: z.uuid(), poolName: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1TenantTenantIdPoolPoolName: t.procedure
    .input(
      z.object({
        tenantId: z.uuid(),
        poolName: z.string(),
        domainUserCredentials: DomainUserCredentialsSchema.exactOptional(),
        hotPoolSettings: HotPoolSettingsSchema.exactOptional(),
        poolGroupName: z.string(),
        tags: z.record(z.string(), z.string()).nullable().exactOptional(),
        userGroupName: z.string().nullable().exactOptional(),
        vmSpecs: VMSpecsSchema,
      }),
    )
    .output(PoolResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TenantTenantIdPoolGroupPoolGroupName: t.procedure
    .input(z.object({ tenantId: z.uuid(), poolGroupName: z.string() }))
    .output(PoolGroupResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TenantTenantIdPoolGroupPoolGroupName: t.procedure
    .input(
      z.object({
        tenantId: z.uuid(),
        poolGroupName: z.string(),
        displayName: z.string(),
        region: AzureLocationSchema,
        tags: z.record(z.string(), z.string()).nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TenantTenantIdPoolGroupPoolGroupName: t.procedure
    .input(z.object({ tenantId: z.uuid(), poolGroupName: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1TenantTenantIdPoolGroupPoolGroupName: t.procedure
    .input(
      z.object({
        tenantId: z.uuid(),
        poolGroupName: z.string(),
        displayName: z.string(),
        tags: z.record(z.string(), z.string()).nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TenantTenantIdPoolPoolNameVm: t.procedure
    .input(z.object({ tenantId: z.uuid(), poolName: z.string() }))
    .output(z.array(VMResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TenantTenantIdPoolPoolNameVmVmName: t.procedure
    .input(z.object({ tenantId: z.uuid(), poolName: z.string(), vmName: z.string() }))
    .output(VMResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TenantTenantIdPoolPoolNameVmVmName: t.procedure
    .input(
      z.object({
        tenantId: z.uuid(),
        poolName: z.string(),
        vmName: z.string(),
        user: UserIdentitySchema,
      }),
    )
    .output(VMResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TenantTenantIdPoolPoolNameVmVmName: t.procedure
    .input(z.object({ tenantId: z.uuid(), poolName: z.string(), vmName: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TenantTenantIdPoolPoolNameVmVmNameStart: t.procedure
    .input(z.object({ tenantId: z.uuid(), poolName: z.string(), vmName: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TenantTenantIdPoolPoolNameVmVmNameStop: t.procedure
    .input(z.object({ tenantId: z.uuid(), poolName: z.string(), vmName: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2PrebuildsDelete: t.procedure.input(DeletePrebuildTemplatesBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV2PrebuildsRepositoryRepoIdBranchBranchName: t.procedure
    .input(
      z.object({
        repoId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        branchName: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2PrebuildsTemplates: t.procedure
    .input(CreatePrebuildTemplateBodySchema)
    .output(CreateTemplateResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PrebuildsTemplatesSkusRepoRepoIdBranchBranchNameHashPrebuildHashLocationLocationDevcontainerpathDevContainerPath:
    t.procedure
      .input(
        z.object({
          repoId: z.string(),
          branchName: z.string(),
          prebuildHash: z.string(),
          location: z.string(),
          devContainerPath: z.string(),
          storageType: StorageTypeSchema.exactOptional(),
          fastPathEnabled: z.boolean().exactOptional(),
        }),
      )
      .output(PrebuildReadinessResultSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV2PrebuildsTemplatesUpdatemaxversions: t.procedure
    .input(UpdatePrebuildTemplateVersionsBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2PrebuildsTemplatesTemplateIdUpdatestatus: t.procedure
    .input(z.object({ templateId: z.uuid(), isSuccess: z.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
