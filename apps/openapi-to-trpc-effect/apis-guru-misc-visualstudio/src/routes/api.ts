import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
  postApiV1AgentTelemetry: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(TelemetryDataSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AgentTelemetryStandalone: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(TelemetryDataSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AgentsFamily: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ family: Schema.String })))
    .output(Schema.toStandardSchemaV1(AgentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Environments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          planId: Schema.optionalKey(Schema.String),
          deleted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CloudEnvironmentResultSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Environments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access: Schema.optionalKey(Schema.Boolean),
          analyticsTrackingId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          autoShutdownDelayMinutes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          billableOwner: Schema.optionalKey(BillableOwnerBodySchema),
          connection: Schema.optionalKey(ConnectionInfoBodySchema),
          containerImage: Schema.optionalKey(Schema.NullOr(Schema.String)),
          createAsPrebuild: Schema.optionalKey(Schema.Boolean),
          devContainerJson: Schema.optionalKey(Schema.NullOr(Schema.String)),
          devContainerPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
          experimentalFeatures: Schema.optionalKey(ExperimentalFeaturesBodySchema),
          features: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, Schema.NullOr(Schema.String))),
          ),
          friendlyName: Schema.String,
          gitHubApiUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
          gitHubAppUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
          gitHubPfsAuthEndpoint: Schema.optionalKey(Schema.NullOr(Schema.String)),
          githubEnvironmentEndpoint: Schema.optionalKey(Schema.NullOr(Schema.String)),
          hasDevcontainerJson: Schema.optionalKey(Schema.Boolean),
          identity: Schema.optionalKey(IdentityBodySchema),
          label: Schema.optionalKey(Schema.NullOr(Schema.String)),
          location: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaDeprecated: true }),
          ),
          netmonCorrelationData: Schema.optionalKey(NetmonCorrelationDataBodySchema),
          personalization: Schema.optionalKey(PersonalizationInfoBodySchema),
          planId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          platform: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaDeprecated: true }),
          ),
          runtimeConstraints: Schema.optionalKey(RuntimeConstraintsBodySchema),
          secrets: Schema.optionalKey(Schema.NullOr(Schema.Array(SecretDataBodySchema))),
          seed: Schema.optionalKey(SeedInfoBodySchema),
          skuName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          testAccount: Schema.optionalKey(Schema.Boolean),
          type: Schema.String,
          userTier: Schema.optionalKey(Schema.NullOr(Schema.String)),
          workingDirectory: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CloudEnvironmentResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EnvironmentsEnvironmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environmentId: Schema.String.check(Schema.isUUID()),
          connect: Schema.optionalKey(Schema.Boolean),
          pfConnect: Schema.optionalKey(Schema.Boolean),
          deleted: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CloudEnvironmentResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1EnvironmentsEnvironmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1EnvironmentsEnvironmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environmentId: Schema.String,
          autoShutdownDelayMinutes: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())),
          ),
          failoverDetails: Schema.optionalKey(FailoverDetailsSchema),
          friendlyName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          planAccessToken: Schema.optionalKey(Schema.NullOr(Schema.String)),
          planId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          skuName: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CloudEnvironmentResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EnvironmentsEnvironmentIdCallback: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environmentId: Schema.String,
          payload: Schema.optionalKey(EnvironmentRegistrationCallbackPayloadBodySchema),
          type: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CloudEnvironmentResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EnvironmentsEnvironmentIdArchive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UnfilteredCloudEnvironmentResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EnvironmentsEnvironmentIdArchive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CloudEnvironmentResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EnvironmentsEnvironmentIdExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CloudEnvironmentResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1EnvironmentsEnvironmentIdFolder: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environmentId: Schema.String,
          recentFolderPaths: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CloudEnvironmentResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EnvironmentsEnvironmentIdHeartbeattoken: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ environmentId: Schema.String })))
    .output(Schema.toStandardSchemaV1(CloudEnvironmentResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EnvironmentsEnvironmentIdNotify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environmentId: Schema.String.check(Schema.isUUID()),
          details: Schema.optionalKey(Schema.NullOr(Schema.String)),
          displayMode: Schema.optionalKey(Schema.NullOr(Schema.String)),
          message: Schema.optionalKey(Schema.NullOr(Schema.String)),
          modal: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EnvironmentsEnvironmentIdPortsPort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environmentId: Schema.String,
          port: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(65535),
          ),
          privacy: Schema.optionalKey(PrivacyEnumSchema),
          tunnelType: Schema.optionalKey(TunnelTypeSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1EnvironmentsEnvironmentIdPortsPort: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environmentId: Schema.String,
          port: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(65535),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1EnvironmentsEnvironmentIdRestore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EnvironmentsEnvironmentIdSecrets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environmentId: Schema.String.check(Schema.isUUID()),
          secrets: Schema.optionalKey(Schema.NullOr(Schema.Array(SecretDataBodySchema))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CloudEnvironmentResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EnvironmentsEnvironmentIdShutdown: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CloudEnvironmentResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EnvironmentsEnvironmentIdStart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environmentId: Schema.String.check(Schema.isUUID()),
          access: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CloudEnvironmentResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EnvironmentsEnvironmentIdState: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EnvironmentsEnvironmentIdUpdates: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ environmentId: Schema.String })))
    .output(Schema.toStandardSchemaV1(CloudEnvironmentResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GenevaActionsBillingResend: t.procedure
    .input(Schema.toStandardSchemaV1(ReplayBillRequestBodySchema))
    .output(Schema.toStandardSchemaV1(BillSummarySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GenevaActionsBillingEnvironmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environmentId: Schema.String.check(Schema.isUUID()),
          startTime: Schema.optionalKey(Schema.String),
          endTime: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BillSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GenevaActionsBillingEnvironmentIdStateChanges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvironmentStateChangeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GenevaActionsBillingEnvironmentIdStateChanges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environmentId: Schema.String.check(Schema.isUUID()),
          newValue: Schema.optionalKey(CloudEnvironmentStateSchema),
          oldValue: Schema.optionalKey(CloudEnvironmentStateSchema),
          time: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvironmentStateChangeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GenevaActionsConfigurationTarget: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target: Schema.String,
          comment: Schema.optionalKey(Schema.NullOr(Schema.String)),
          key: Schema.optionalKey(Schema.NullOr(Schema.String)),
          value: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SystemConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GenevaActionsConfigurationTargetKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target: Schema.String, key: Schema.String })))
    .output(Schema.toStandardSchemaV1(SystemConfigurationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1GenevaActionsConfigurationTargetKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ target: Schema.String, key: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GenevaActionsEnvironmentsEnvironmentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ environmentId: Schema.String })))
    .output(Schema.toStandardSchemaV1(CloudEnvironmentResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1GenevaActionsEnvironmentsEnvironmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environmentId: Schema.String.check(Schema.isUUID()),
          deletionType: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1GenevaActionsEnvironmentsEnvironmentIdArchive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CloudEnvironmentResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GenevaActionsEnvironmentsEnvironmentIdArchivedStorageSasTargetBlob: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ environmentId: Schema.String, targetBlob: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1GenevaActionsEnvironmentsEnvironmentIdShutdown: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CloudEnvironmentResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GenevaActionsEnvironmentsEnvironmentIdUploadRunningVmLogs: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ environmentId: Schema.String })))
    .output(Schema.toStandardSchemaV1(VmLogsUploadInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GenevaActionsPoolsChangeResourceDeletionSetting: t.procedure
    .input(Schema.toStandardSchemaV1(ChangeResourceDeletionRequestBodySchema))
    .output(Schema.toStandardSchemaV1(SystemConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GenevaActionsPoolsPoolCodeRotatePool: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ poolCode: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GenevaActionsPoolsTarget: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          target: Schema.String,
          comment: Schema.optionalKey(Schema.NullOr(Schema.String)),
          maxTargetCount: Schema.optionalKey(Schema.NullOr(Schema.String)),
          minTargetCount: Schema.optionalKey(Schema.NullOr(Schema.String)),
          poolCode: Schema.optionalKey(Schema.NullOr(Schema.String)),
          poolType: Schema.optionalKey(Schema.NullOr(Schema.String)),
          region: Schema.optionalKey(Schema.NullOr(Schema.String)),
          targetCount: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SystemConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GenevaActionsPrebuildsPoolsCreateorupdatesettings: t.procedure
    .input(Schema.toStandardSchemaV1(PoolSettingsBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GenevaActionsPrebuildsPoolsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(PoolSettingsBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GenevaActionsPrivacyRefreshProfileTelemetryProperties: t.procedure
    .input(Schema.toStandardSchemaV1(RefreshProfileTelemetryPropertiesRequestSchema))
    .output(Schema.toStandardSchemaV1(RefreshProfileTelemetryPropertiesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GenevaActionsResourcesResourceIdUnderInvestigation: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ resourceId: Schema.String })))
    .output(Schema.toStandardSchemaV1(UnderInvestigationResponseBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GenevaActionsVnetPoolDefinitions: t.procedure
    .input(Schema.toStandardSchemaV1(PoolDefinitionInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1GenevaActionsVnetPoolDefinitions: t.procedure
    .input(Schema.toStandardSchemaV1(PoolDefinitionInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1HeartBeat: t.procedure
    .input(Schema.toStandardSchemaV1(HeartBeatBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Locations: t.procedure
    .output(Schema.toStandardSchemaV1(LocationsResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1LocationsLocation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ location: Schema.String, planId: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LocationInfoResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1PrebuildsPoolsPoolIdInstances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          poolId: Schema.String,
          environmentOptions: Schema.optionalKey(PrebuildEnvironmentOptionsSchema),
          secrets: Schema.optionalKey(Schema.NullOr(Schema.Array(SecretDataBodySchema))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PrebuildsPoolsPoolIdInstances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          poolId: Schema.String,
          environmentOptions: Schema.optionalKey(PrebuildEnvironmentOptionsSchema),
          secrets: Schema.optionalKey(Schema.NullOr(Schema.Array(SecretDataBodySchema))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PrebuildsTemplateEnvironmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ environmentId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PrebuildTemplateInfoResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PrebuildsTemplatesRepoRepoIdBranchBranchNameHashPrebuildHashLocationLocationSkus:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            repoId: Schema.String,
            branchName: Schema.String,
            prebuildHash: Schema.String,
            location: Schema.String,
            storageType: Schema.optionalKey(StorageTypeSchema),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(PrebuildReadinessResultSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV1Sas: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ScopedSecretResultBodySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Secrets: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ planId: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ScopedSecretResultBodySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Secrets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          planId: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(Schema.NullOr(Schema.Array(SecretFilterBodySchema))),
          notes: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 200, {
                  expected: 'a string of at most 200 characters',
                }),
              ),
            ),
          ),
          scope: Schema.optionalKey(SecretScopeSchema),
          secretName: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^(?!CLOUDENV.*$)[a-zA-Z_][a-zA-Z0-9_]{0,199}$/),
              ),
            ),
          ),
          type: Schema.optionalKey(SecretTypeSchema),
          value: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 65536, {
                  expected: 'a string of at most 65536 characters',
                }),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScopedSecretResultBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SecretsSecretId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          planId: Schema.optionalKey(Schema.String),
          secretId: Schema.String.check(Schema.isUUID()),
          filters: Schema.optionalKey(Schema.NullOr(Schema.Array(SecretFilterBodySchema))),
          notes: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 200, {
                  expected: 'a string of at most 200 characters',
                }),
              ),
            ),
          ),
          scope: Schema.optionalKey(SecretScopeSchema),
          secretName: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^(?!CLOUDENV.*$)[a-zA-Z_][a-zA-Z0-9_]{0,199}$/),
              ),
            ),
          ),
          value: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 65536, {
                  expected: 'a string of at most 65536 characters',
                }),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScopedSecretResultBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SecretsSecretId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          planId: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(SecretScopeSchema),
          secretId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TenantTenantId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ tenantId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(TenantInfoResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TenantTenantId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ tenantId: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TenantTenantId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ tenantId: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TokensPlansPlanNameDeleteAllCodespaces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          planName: Schema.String,
          expiration: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TokensPlansPlanNameReadAllCodespaces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          planName: Schema.String,
          expiration: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TokensPlansPlanNameWriteCodespaces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          planName: Schema.String,
          expiration: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TokensPlansPlanNameWriteDelegates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          planName: Schema.String,
          environmentIds: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          expiration: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          identity: Schema.optionalKey(DelegateIdentitySchema),
          portNumbers: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          ),
          scope: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceName:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            providerNamespace: Schema.String,
            resourceName: Schema.String,
            id: Schema.optionalKey(Schema.NullOr(Schema.String)),
            identity: Schema.optionalKey(PlanResourceIdentitySchema),
            location: Schema.optionalKey(Schema.NullOr(Schema.String)),
            name: Schema.optionalKey(Schema.NullOr(Schema.String)),
            properties: Schema.optionalKey(PlanResourcePropertiesSchema),
            provisioningState: Schema.optionalKey(Schema.NullOr(Schema.String)),
            tags: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
            type: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameDeleteAllCodespaces:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            providerNamespace: Schema.String,
            resourceName: Schema.String,
            expiration: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameDeleteAllEnvironments:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            providerNamespace: Schema.String,
            resourceName: Schema.String,
            expiration: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameReadAllCodespaces:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            providerNamespace: Schema.String,
            resourceName: Schema.String,
            expiration: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameReadAllEnvironments:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            providerNamespace: Schema.String,
            resourceName: Schema.String,
            expiration: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteCodespaces:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            providerNamespace: Schema.String,
            resourceName: Schema.String,
            expiration: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteDelegates:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            providerNamespace: Schema.String,
            resourceName: Schema.String,
            environmentIds: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
            expiration: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
            ),
            identity: Schema.optionalKey(DelegateIdentitySchema),
            portNumbers: Schema.optionalKey(
              Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
            ),
            scope: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteEnvironments:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            providerNamespace: Schema.String,
            resourceName: Schema.String,
            expiration: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV1TunnelEnvironmentIdPortInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environmentId: Schema.String.check(Schema.isUUID()),
          portNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TunnelPortInfoResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UserSubscriptions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.optionalKey(Schema.String) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UserSubscriptions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.optionalKey(Schema.String) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PoolsDefault: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ skuName: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PoolStatusResponseBodySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SubscriptionsSubscriptionIdProvidersGitHubNetworkResourceTypeSubscriptionLifeCycleNotification:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceType: Schema.String,
            properties: Schema.optionalKey(RPSubscriptionPropertiesSchema),
            registrationDate: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            state: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdProvidersGitHubNetworkResourceTypeResourceReadBegin:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceType: Schema.String,
            value: Schema.optionalKey(Schema.NullOr(Schema.Array(NetworkSettingsResourceSchema))),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putApiV1SubscriptionsSubscriptionIdProvidersMicrosoftCodespacesPlansSubscriptionLifeCycleNotification:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            properties: Schema.optionalKey(RPSubscriptionPropertiesSchema),
            registrationDate: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            state: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdProvidersMicrosoftCodespacesPlansResourceReadBegin:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            value: Schema.optionalKey(Schema.NullOr(Schema.Array(PlanResourceSchema))),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putApiV1SubscriptionsSubscriptionIdProvidersMicrosoftVSOnlinePlansSubscriptionLifeCycleNotification:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            properties: Schema.optionalKey(RPSubscriptionPropertiesSchema),
            registrationDate: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            state: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdProvidersMicrosoftVSOnlinePlansResourceReadBegin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String,
          value: Schema.optionalKey(Schema.NullOr(Schema.Array(PlanResourceSchema))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceReadBegin:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            resourceType: Schema.String,
            value: Schema.optionalKey(Schema.NullOr(Schema.Array(NetworkSettingsResourceSchema))),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceName:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            resourceType: Schema.String,
            resourceName: Schema.String,
            id: Schema.optionalKey(Schema.NullOr(Schema.String)),
            location: Schema.optionalKey(Schema.NullOr(Schema.String)),
            name: Schema.optionalKey(Schema.NullOr(Schema.String)),
            properties: Schema.optionalKey(NetworkSettingsResourcePropertiesSchema),
            provisioningState: Schema.optionalKey(Schema.NullOr(Schema.String)),
            tags: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
            type: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceName:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            resourceType: Schema.String,
            resourceName: Schema.String,
            id: Schema.optionalKey(Schema.NullOr(Schema.String)),
            location: Schema.optionalKey(Schema.NullOr(Schema.String)),
            name: Schema.optionalKey(Schema.NullOr(Schema.String)),
            properties: Schema.optionalKey(NetworkSettingsResourcePropertiesSchema),
            provisioningState: Schema.optionalKey(Schema.NullOr(Schema.String)),
            tags: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
            type: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceName:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            resourceType: Schema.String,
            resourceName: Schema.String,
            id: Schema.optionalKey(Schema.NullOr(Schema.String)),
            location: Schema.optionalKey(Schema.NullOr(Schema.String)),
            name: Schema.optionalKey(Schema.NullOr(Schema.String)),
            properties: Schema.optionalKey(NetworkSettingsResourcePropertiesSchema),
            provisioningState: Schema.optionalKey(Schema.NullOr(Schema.String)),
            tags: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
            type: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceCreationCompleted:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            resourceType: Schema.String,
            resourceName: Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceCreationValidate:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            resourceType: Schema.String,
            resourceName: Schema.String,
            id: Schema.optionalKey(Schema.NullOr(Schema.String)),
            location: Schema.optionalKey(Schema.NullOr(Schema.String)),
            name: Schema.optionalKey(Schema.NullOr(Schema.String)),
            properties: Schema.optionalKey(NetworkSettingsResourcePropertiesSchema),
            provisioningState: Schema.optionalKey(Schema.NullOr(Schema.String)),
            tags: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
            type: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceDeletionCompleted:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            resourceType: Schema.String,
            resourceName: Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceDeletionValidate:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            resourceType: Schema.String,
            resourceName: Schema.String,
            id: Schema.optionalKey(Schema.NullOr(Schema.String)),
            location: Schema.optionalKey(Schema.NullOr(Schema.String)),
            name: Schema.optionalKey(Schema.NullOr(Schema.String)),
            properties: Schema.optionalKey(NetworkSettingsResourcePropertiesSchema),
            provisioningState: Schema.optionalKey(Schema.NullOr(Schema.String)),
            tags: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
            type: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourcePatchCompleted:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            resourceType: Schema.String,
            resourceName: Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourcePatchValidate:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            resourceType: Schema.String,
            resourceName: Schema.String,
            id: Schema.optionalKey(Schema.NullOr(Schema.String)),
            location: Schema.optionalKey(Schema.NullOr(Schema.String)),
            name: Schema.optionalKey(Schema.NullOr(Schema.String)),
            properties: Schema.optionalKey(NetworkSettingsResourcePropertiesSchema),
            provisioningState: Schema.optionalKey(Schema.NullOr(Schema.String)),
            tags: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
            type: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceReadBegin:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            resourceType: Schema.String,
            resourceName: Schema.String,
            id: Schema.optionalKey(Schema.NullOr(Schema.String)),
            location: Schema.optionalKey(Schema.NullOr(Schema.String)),
            name: Schema.optionalKey(Schema.NullOr(Schema.String)),
            properties: Schema.optionalKey(NetworkSettingsResourcePropertiesSchema),
            provisioningState: Schema.optionalKey(Schema.NullOr(Schema.String)),
            tags: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
            type: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceReadBegin:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            value: Schema.optionalKey(Schema.NullOr(Schema.Array(PlanResourceSchema))),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceName:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            resourceName: Schema.String,
            id: Schema.optionalKey(Schema.NullOr(Schema.String)),
            identity: Schema.optionalKey(PlanResourceIdentitySchema),
            location: Schema.optionalKey(Schema.NullOr(Schema.String)),
            name: Schema.optionalKey(Schema.NullOr(Schema.String)),
            properties: Schema.optionalKey(PlanResourcePropertiesSchema),
            provisioningState: Schema.optionalKey(Schema.NullOr(Schema.String)),
            tags: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
            type: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteAllCodespaces:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            resourceName: Schema.String,
            expiration: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteAllEnvironments:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            resourceName: Schema.String,
            expiration: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadAllCodespaces:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            resourceName: Schema.String,
            expiration: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadAllEnvironments:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            resourceName: Schema.String,
            expiration: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadDelegates:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            resourceName: Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceCreationCompleted:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            resourceName: Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceCreationValidate:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            resourceName: Schema.String,
            id: Schema.optionalKey(Schema.NullOr(Schema.String)),
            identity: Schema.optionalKey(PlanResourceIdentitySchema),
            location: Schema.optionalKey(Schema.NullOr(Schema.String)),
            name: Schema.optionalKey(Schema.NullOr(Schema.String)),
            properties: Schema.optionalKey(PlanResourcePropertiesSchema),
            provisioningState: Schema.optionalKey(Schema.NullOr(Schema.String)),
            tags: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
            type: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceDeletionValidate:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            resourceName: Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourcePatchCompleted:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            resourceName: Schema.String,
            identity: Schema.optionalKey(PlanResourceIdentitySchema),
            properties: Schema.optionalKey(PlanResourcePropertiesSchema),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourcePatchValidate:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            resourceName: Schema.String,
            identity: Schema.optionalKey(PlanResourceIdentitySchema),
            properties: Schema.optionalKey(PlanResourcePropertiesSchema),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceReadBegin:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            resourceName: Schema.String,
            id: Schema.optionalKey(Schema.NullOr(Schema.String)),
            identity: Schema.optionalKey(PlanResourceIdentitySchema),
            location: Schema.optionalKey(Schema.NullOr(Schema.String)),
            name: Schema.optionalKey(Schema.NullOr(Schema.String)),
            properties: Schema.optionalKey(PlanResourcePropertiesSchema),
            provisioningState: Schema.optionalKey(Schema.NullOr(Schema.String)),
            tags: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
            type: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteCodespaces:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            resourceName: Schema.String,
            expiration: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteDelegates:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            resourceName: Schema.String,
            environmentIds: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
            expiration: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
            ),
            identity: Schema.optionalKey(DelegateIdentitySchema),
            portNumbers: Schema.optionalKey(
              Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
            ),
            scope: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteEnvironments:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            resourceName: Schema.String,
            expiration: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceReadBegin:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            value: Schema.optionalKey(Schema.NullOr(Schema.Array(PlanResourceSchema))),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceName:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            resourceName: Schema.String,
            id: Schema.optionalKey(Schema.NullOr(Schema.String)),
            identity: Schema.optionalKey(PlanResourceIdentitySchema),
            location: Schema.optionalKey(Schema.NullOr(Schema.String)),
            name: Schema.optionalKey(Schema.NullOr(Schema.String)),
            properties: Schema.optionalKey(PlanResourcePropertiesSchema),
            provisioningState: Schema.optionalKey(Schema.NullOr(Schema.String)),
            tags: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
            type: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteAllCodespaces:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            resourceName: Schema.String,
            expiration: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteAllEnvironments:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            resourceName: Schema.String,
            expiration: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadAllCodespaces:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            resourceName: Schema.String,
            expiration: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadAllEnvironments:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            resourceName: Schema.String,
            expiration: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadDelegates:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            resourceName: Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceCreationCompleted:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            resourceName: Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceCreationValidate:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            resourceName: Schema.String,
            id: Schema.optionalKey(Schema.NullOr(Schema.String)),
            identity: Schema.optionalKey(PlanResourceIdentitySchema),
            location: Schema.optionalKey(Schema.NullOr(Schema.String)),
            name: Schema.optionalKey(Schema.NullOr(Schema.String)),
            properties: Schema.optionalKey(PlanResourcePropertiesSchema),
            provisioningState: Schema.optionalKey(Schema.NullOr(Schema.String)),
            tags: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
            type: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceDeletionValidate:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            resourceName: Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourcePatchCompleted:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            resourceName: Schema.String,
            identity: Schema.optionalKey(PlanResourceIdentitySchema),
            properties: Schema.optionalKey(PlanResourcePropertiesSchema),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourcePatchValidate:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            resourceName: Schema.String,
            identity: Schema.optionalKey(PlanResourceIdentitySchema),
            properties: Schema.optionalKey(PlanResourcePropertiesSchema),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceReadBegin:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            resourceName: Schema.String,
            id: Schema.optionalKey(Schema.NullOr(Schema.String)),
            identity: Schema.optionalKey(PlanResourceIdentitySchema),
            location: Schema.optionalKey(Schema.NullOr(Schema.String)),
            name: Schema.optionalKey(Schema.NullOr(Schema.String)),
            properties: Schema.optionalKey(PlanResourcePropertiesSchema),
            provisioningState: Schema.optionalKey(Schema.NullOr(Schema.String)),
            tags: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
            type: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteCodespaces:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            resourceName: Schema.String,
            expiration: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteDelegates:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            resourceName: Schema.String,
            environmentIds: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
            expiration: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
            ),
            identity: Schema.optionalKey(DelegateIdentitySchema),
            portNumbers: Schema.optionalKey(
              Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
            ),
            scope: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteEnvironments:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            resourceName: Schema.String,
            expiration: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteDelegates:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            resourceName: Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteDelegates:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            subscriptionId: Schema.String,
            resourceGroup: Schema.String,
            resourceName: Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV1TenantTenantIdPoolPoolName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tenantId: Schema.String.check(Schema.isUUID()), poolName: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PoolResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TenantTenantIdPoolPoolName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenantId: Schema.String.check(Schema.isUUID()),
          poolName: Schema.String,
          domainUserCredentials: Schema.optionalKey(DomainUserCredentialsSchema),
          hotPoolSettings: Schema.optionalKey(HotPoolSettingsSchema),
          poolGroupName: Schema.String,
          tags: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
          userGroupName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          vmSpecs: VMSpecsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PoolResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TenantTenantIdPoolPoolName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tenantId: Schema.String.check(Schema.isUUID()), poolName: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1TenantTenantIdPoolPoolName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenantId: Schema.String.check(Schema.isUUID()),
          poolName: Schema.String,
          domainUserCredentials: Schema.optionalKey(DomainUserCredentialsSchema),
          hotPoolSettings: Schema.optionalKey(HotPoolSettingsSchema),
          poolGroupName: Schema.String,
          tags: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
          userGroupName: Schema.optionalKey(Schema.NullOr(Schema.String)),
          vmSpecs: VMSpecsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PoolResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TenantTenantIdPoolGroupPoolGroupName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenantId: Schema.String.check(Schema.isUUID()),
          poolGroupName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PoolGroupResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TenantTenantIdPoolGroupPoolGroupName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenantId: Schema.String.check(Schema.isUUID()),
          poolGroupName: Schema.String,
          displayName: Schema.String,
          region: AzureLocationSchema,
          tags: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TenantTenantIdPoolGroupPoolGroupName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenantId: Schema.String.check(Schema.isUUID()),
          poolGroupName: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1TenantTenantIdPoolGroupPoolGroupName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenantId: Schema.String.check(Schema.isUUID()),
          poolGroupName: Schema.String,
          displayName: Schema.String,
          tags: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TenantTenantIdPoolPoolNameVm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tenantId: Schema.String.check(Schema.isUUID()), poolName: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(VMResultSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TenantTenantIdPoolPoolNameVmVmName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenantId: Schema.String.check(Schema.isUUID()),
          poolName: Schema.String,
          vmName: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VMResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TenantTenantIdPoolPoolNameVmVmName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenantId: Schema.String.check(Schema.isUUID()),
          poolName: Schema.String,
          vmName: Schema.String,
          user: UserIdentitySchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VMResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TenantTenantIdPoolPoolNameVmVmName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenantId: Schema.String.check(Schema.isUUID()),
          poolName: Schema.String,
          vmName: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TenantTenantIdPoolPoolNameVmVmNameStart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenantId: Schema.String.check(Schema.isUUID()),
          poolName: Schema.String,
          vmName: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TenantTenantIdPoolPoolNameVmVmNameStop: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenantId: Schema.String.check(Schema.isUUID()),
          poolName: Schema.String,
          vmName: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2PrebuildsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(DeletePrebuildTemplatesBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2PrebuildsRepositoryRepoIdBranchBranchName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repoId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          branchName: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2PrebuildsTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePrebuildTemplateBodySchema))
    .output(Schema.toStandardSchemaV1(CreateTemplateResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PrebuildsTemplatesSkusRepoRepoIdBranchBranchNameHashPrebuildHashLocationLocationDevcontainerpathDevContainerPath:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            repoId: Schema.String,
            branchName: Schema.String,
            prebuildHash: Schema.String,
            location: Schema.String,
            devContainerPath: Schema.String,
            storageType: Schema.optionalKey(StorageTypeSchema),
            fastPathEnabled: Schema.optionalKey(Schema.Boolean),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(PrebuildReadinessResultSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV2PrebuildsTemplatesUpdatemaxversions: t.procedure
    .input(Schema.toStandardSchemaV1(UpdatePrebuildTemplateVersionsBodySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2PrebuildsTemplatesTemplateIdUpdatestatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateId: Schema.String.check(Schema.isUUID()),
          isSuccess: Schema.Boolean,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
