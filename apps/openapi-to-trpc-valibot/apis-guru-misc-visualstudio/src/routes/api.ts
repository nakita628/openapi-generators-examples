import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
  postApiV1AgentTelemetry: t.procedure.input(v.array(TelemetryDataSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1AgentTelemetryStandalone: t.procedure
    .input(v.array(TelemetryDataSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AgentsFamily: t.procedure
    .input(v.object({ family: v.string() }))
    .output(AgentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Environments: t.procedure
    .input(
      v.object({
        name: v.optional(v.string()),
        planId: v.optional(v.string()),
        deleted: v.optional(v.boolean(), false),
      }),
    )
    .output(v.array(CloudEnvironmentResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Environments: t.procedure
    .input(
      v.object({
        access: v.optional(v.boolean()),
        analyticsTrackingId: v.optional(v.nullable(v.string())),
        autoShutdownDelayMinutes: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        billableOwner: v.optional(BillableOwnerBodySchema),
        connection: v.optional(ConnectionInfoBodySchema),
        containerImage: v.optional(v.nullable(v.string())),
        createAsPrebuild: v.optional(v.boolean()),
        devContainerJson: v.optional(v.nullable(v.string())),
        devContainerPath: v.optional(v.nullable(v.string())),
        experimentalFeatures: v.optional(ExperimentalFeaturesBodySchema),
        features: v.optional(v.nullable(v.record(v.string(), v.nullable(v.string())))),
        friendlyName: v.string(),
        gitHubApiUrl: v.optional(v.nullable(v.string())),
        gitHubAppUrl: v.optional(v.nullable(v.string())),
        gitHubPfsAuthEndpoint: v.optional(v.nullable(v.string())),
        githubEnvironmentEndpoint: v.optional(v.nullable(v.string())),
        hasDevcontainerJson: v.optional(v.boolean()),
        identity: v.optional(IdentityBodySchema),
        label: v.optional(v.nullable(v.string())),
        location: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true }))),
        netmonCorrelationData: v.optional(NetmonCorrelationDataBodySchema),
        personalization: v.optional(PersonalizationInfoBodySchema),
        planId: v.optional(v.nullable(v.string())),
        platform: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ deprecated: true }))),
        runtimeConstraints: v.optional(RuntimeConstraintsBodySchema),
        secrets: v.optional(v.nullable(v.array(SecretDataBodySchema))),
        seed: v.optional(SeedInfoBodySchema),
        skuName: v.optional(v.nullable(v.string())),
        testAccount: v.optional(v.boolean()),
        type: v.string(),
        userTier: v.optional(v.nullable(v.string())),
        workingDirectory: v.optional(v.nullable(v.string())),
      }),
    )
    .output(CloudEnvironmentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EnvironmentsEnvironmentId: t.procedure
    .input(
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        connect: v.optional(v.boolean()),
        pfConnect: v.optional(v.boolean()),
        deleted: v.optional(v.boolean(), false),
      }),
    )
    .output(CloudEnvironmentResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1EnvironmentsEnvironmentId: t.procedure
    .input(
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1EnvironmentsEnvironmentId: t.procedure
    .input(
      v.object({
        environmentId: v.string(),
        autoShutdownDelayMinutes: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        failoverDetails: v.optional(FailoverDetailsSchema),
        friendlyName: v.optional(v.nullable(v.string())),
        planAccessToken: v.optional(v.nullable(v.string())),
        planId: v.optional(v.nullable(v.string())),
        skuName: v.optional(v.nullable(v.string())),
      }),
    )
    .output(CloudEnvironmentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EnvironmentsEnvironmentIdCallback: t.procedure
    .input(
      v.object({
        environmentId: v.string(),
        payload: v.optional(EnvironmentRegistrationCallbackPayloadBodySchema),
        type: v.string(),
      }),
    )
    .output(CloudEnvironmentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EnvironmentsEnvironmentIdArchive: t.procedure
    .input(
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(UnfilteredCloudEnvironmentResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EnvironmentsEnvironmentIdArchive: t.procedure
    .input(
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(CloudEnvironmentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EnvironmentsEnvironmentIdExport: t.procedure
    .input(
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(CloudEnvironmentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1EnvironmentsEnvironmentIdFolder: t.procedure
    .input(
      v.object({
        environmentId: v.string(),
        recentFolderPaths: v.optional(v.nullable(v.array(v.string()))),
      }),
    )
    .output(CloudEnvironmentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EnvironmentsEnvironmentIdHeartbeattoken: t.procedure
    .input(v.object({ environmentId: v.string() }))
    .output(CloudEnvironmentResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EnvironmentsEnvironmentIdNotify: t.procedure
    .input(
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        details: v.optional(v.nullable(v.string())),
        displayMode: v.optional(v.nullable(v.string())),
        message: v.optional(v.nullable(v.string())),
        modal: v.optional(v.boolean()),
      }),
    )
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EnvironmentsEnvironmentIdPortsPort: t.procedure
    .input(
      v.object({
        environmentId: v.string(),
        port: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(65535),
        ),
        privacy: v.optional(PrivacyEnumSchema),
        tunnelType: v.optional(TunnelTypeSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1EnvironmentsEnvironmentIdPortsPort: t.procedure
    .input(
      v.object({
        environmentId: v.string(),
        port: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(65535),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1EnvironmentsEnvironmentIdRestore: t.procedure
    .input(
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1EnvironmentsEnvironmentIdSecrets: t.procedure
    .input(
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        secrets: v.optional(v.nullable(v.array(SecretDataBodySchema))),
      }),
    )
    .output(CloudEnvironmentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EnvironmentsEnvironmentIdShutdown: t.procedure
    .input(
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(CloudEnvironmentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1EnvironmentsEnvironmentIdStart: t.procedure
    .input(
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        access: v.optional(v.boolean()),
      }),
    )
    .output(CloudEnvironmentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EnvironmentsEnvironmentIdState: t.procedure
    .input(
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EnvironmentsEnvironmentIdUpdates: t.procedure
    .input(v.object({ environmentId: v.string() }))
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
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        startTime: v.optional(v.string()),
        endTime: v.optional(v.string()),
      }),
    )
    .output(BillSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GenevaActionsBillingEnvironmentIdStateChanges: t.procedure
    .input(
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(EnvironmentStateChangeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GenevaActionsBillingEnvironmentIdStateChanges: t.procedure
    .input(
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        newValue: v.optional(CloudEnvironmentStateSchema),
        oldValue: v.optional(CloudEnvironmentStateSchema),
        time: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
      }),
    )
    .output(EnvironmentStateChangeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GenevaActionsConfigurationTarget: t.procedure
    .input(
      v.object({
        target: v.string(),
        comment: v.optional(v.nullable(v.string())),
        key: v.optional(v.nullable(v.string())),
        value: v.optional(v.nullable(v.string())),
      }),
    )
    .output(SystemConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GenevaActionsConfigurationTargetKey: t.procedure
    .input(v.object({ target: v.string(), key: v.string() }))
    .output(SystemConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1GenevaActionsConfigurationTargetKey: t.procedure
    .input(v.object({ target: v.string(), key: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GenevaActionsEnvironmentsEnvironmentId: t.procedure
    .input(v.object({ environmentId: v.string() }))
    .output(CloudEnvironmentResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1GenevaActionsEnvironmentsEnvironmentId: t.procedure
    .input(
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        deletionType: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1GenevaActionsEnvironmentsEnvironmentIdArchive: t.procedure
    .input(
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(CloudEnvironmentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GenevaActionsEnvironmentsEnvironmentIdArchivedStorageSasTargetBlob: t.procedure
    .input(v.object({ environmentId: v.string(), targetBlob: v.string() }))
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1GenevaActionsEnvironmentsEnvironmentIdShutdown: t.procedure
    .input(
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(CloudEnvironmentResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GenevaActionsEnvironmentsEnvironmentIdUploadRunningVmLogs: t.procedure
    .input(v.object({ environmentId: v.string() }))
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
    .input(v.object({ poolCode: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1GenevaActionsPoolsTarget: t.procedure
    .input(
      v.object({
        target: v.string(),
        comment: v.optional(v.nullable(v.string())),
        maxTargetCount: v.optional(v.nullable(v.string())),
        minTargetCount: v.optional(v.nullable(v.string())),
        poolCode: v.optional(v.nullable(v.string())),
        poolType: v.optional(v.nullable(v.string())),
        region: v.optional(v.nullable(v.string())),
        targetCount: v.optional(v.nullable(v.string())),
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
    .input(v.object({ resourceId: v.string() }))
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
    .input(v.object({ location: v.string(), planId: v.optional(v.string()) }))
    .output(LocationInfoResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1PrebuildsPoolsPoolIdInstances: t.procedure
    .input(
      v.object({
        poolId: v.string(),
        environmentOptions: v.optional(PrebuildEnvironmentOptionsSchema),
        secrets: v.optional(v.nullable(v.array(SecretDataBodySchema))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PrebuildsPoolsPoolIdInstances: t.procedure
    .input(
      v.object({
        poolId: v.string(),
        environmentOptions: v.optional(PrebuildEnvironmentOptionsSchema),
        secrets: v.optional(v.nullable(v.array(SecretDataBodySchema))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PrebuildsTemplateEnvironmentId: t.procedure
    .input(
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(PrebuildTemplateInfoResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PrebuildsTemplatesRepoRepoIdBranchBranchNameHashPrebuildHashLocationLocationSkus:
    t.procedure
      .input(
        v.object({
          repoId: v.string(),
          branchName: v.string(),
          prebuildHash: v.string(),
          location: v.string(),
          storageType: v.optional(StorageTypeSchema),
        }),
      )
      .output(PrebuildReadinessResultSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV1Sas: t.procedure.output(v.array(ScopedSecretResultBodySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Secrets: t.procedure
    .input(v.partial(v.object({ planId: v.string() })))
    .output(v.array(ScopedSecretResultBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Secrets: t.procedure
    .input(
      v.partial(
        v.object({
          planId: v.string(),
          filters: v.nullable(v.array(SecretFilterBodySchema)),
          notes: v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200))),
          scope: SecretScopeSchema,
          secretName: v.nullable(
            v.pipe(v.string(), v.regex(/^(?!CLOUDENV.*$)[a-zA-Z_][a-zA-Z0-9_]{0,199}$/)),
          ),
          type: SecretTypeSchema,
          value: v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65536))),
        }),
      ),
    )
    .output(ScopedSecretResultBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SecretsSecretId: t.procedure
    .input(
      v.object({
        planId: v.optional(v.string()),
        secretId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        filters: v.optional(v.nullable(v.array(SecretFilterBodySchema))),
        notes: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)))),
        scope: v.optional(SecretScopeSchema),
        secretName: v.optional(
          v.nullable(v.pipe(v.string(), v.regex(/^(?!CLOUDENV.*$)[a-zA-Z_][a-zA-Z0-9_]{0,199}$/))),
        ),
        value: v.optional(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65536))),
        ),
      }),
    )
    .output(ScopedSecretResultBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SecretsSecretId: t.procedure
    .input(
      v.object({
        planId: v.optional(v.string()),
        scope: v.optional(SecretScopeSchema),
        secretId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TenantTenantId: t.procedure
    .input(
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(TenantInfoResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TenantTenantId: t.procedure
    .input(
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TenantTenantId: t.procedure
    .input(
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TokensPlansPlanNameDeleteAllCodespaces: t.procedure
    .input(
      v.object({
        planName: v.string(),
        expiration: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TokensPlansPlanNameReadAllCodespaces: t.procedure
    .input(
      v.object({
        planName: v.string(),
        expiration: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TokensPlansPlanNameWriteCodespaces: t.procedure
    .input(
      v.object({
        planName: v.string(),
        expiration: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TokensPlansPlanNameWriteDelegates: t.procedure
    .input(
      v.object({
        planName: v.string(),
        environmentIds: v.optional(v.nullable(v.array(v.string()))),
        expiration: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        identity: v.optional(DelegateIdentitySchema),
        portNumbers: v.optional(
          v.nullable(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
          ),
        ),
        scope: v.optional(v.nullable(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceName:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          providerNamespace: v.string(),
          resourceName: v.string(),
          id: v.optional(v.nullable(v.string())),
          identity: v.optional(PlanResourceIdentitySchema),
          location: v.optional(v.nullable(v.string())),
          name: v.optional(v.nullable(v.string())),
          properties: v.optional(PlanResourcePropertiesSchema),
          provisioningState: v.optional(v.nullable(v.string())),
          tags: v.optional(v.nullable(v.record(v.string(), v.string()))),
          type: v.optional(v.nullable(v.string())),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameDeleteAllCodespaces:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          providerNamespace: v.string(),
          resourceName: v.string(),
          expiration: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameDeleteAllEnvironments:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          providerNamespace: v.string(),
          resourceName: v.string(),
          expiration: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameReadAllCodespaces:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          providerNamespace: v.string(),
          resourceName: v.string(),
          expiration: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameReadAllEnvironments:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          providerNamespace: v.string(),
          resourceName: v.string(),
          expiration: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteCodespaces:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          providerNamespace: v.string(),
          resourceName: v.string(),
          expiration: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteDelegates:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          providerNamespace: v.string(),
          resourceName: v.string(),
          environmentIds: v.optional(v.nullable(v.array(v.string()))),
          expiration: v.optional(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          identity: v.optional(DelegateIdentitySchema),
          portNumbers: v.optional(
            v.nullable(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            ),
          ),
          scope: v.optional(v.nullable(v.string())),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1TokensSubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersProviderNamespacePlansResourceNameWriteEnvironments:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          providerNamespace: v.string(),
          resourceName: v.string(),
          expiration: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV1TunnelEnvironmentIdPortInfo: t.procedure
    .input(
      v.object({
        environmentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        portNumber: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(TunnelPortInfoResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UserSubscriptions: t.procedure
    .input(v.partial(v.object({ email: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UserSubscriptions: t.procedure
    .input(v.partial(v.object({ email: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PoolsDefault: t.procedure
    .input(v.partial(v.object({ skuName: v.array(v.string()) })))
    .output(v.array(PoolStatusResponseBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1SubscriptionsSubscriptionIdProvidersGitHubNetworkResourceTypeSubscriptionLifeCycleNotification:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceType: v.string(),
          properties: v.optional(RPSubscriptionPropertiesSchema),
          registrationDate: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          state: v.optional(v.nullable(v.string())),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdProvidersGitHubNetworkResourceTypeResourceReadBegin:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceType: v.string(),
          value: v.optional(v.nullable(v.array(NetworkSettingsResourceSchema))),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putApiV1SubscriptionsSubscriptionIdProvidersMicrosoftCodespacesPlansSubscriptionLifeCycleNotification:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          properties: v.optional(RPSubscriptionPropertiesSchema),
          registrationDate: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          state: v.optional(v.nullable(v.string())),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdProvidersMicrosoftCodespacesPlansResourceReadBegin:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          value: v.optional(v.nullable(v.array(PlanResourceSchema))),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putApiV1SubscriptionsSubscriptionIdProvidersMicrosoftVSOnlinePlansSubscriptionLifeCycleNotification:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          properties: v.optional(RPSubscriptionPropertiesSchema),
          registrationDate: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          state: v.optional(v.nullable(v.string())),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdProvidersMicrosoftVSOnlinePlansResourceReadBegin: t.procedure
    .input(
      v.object({
        subscriptionId: v.string(),
        value: v.optional(v.nullable(v.array(PlanResourceSchema))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceReadBegin:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceType: v.string(),
          value: v.optional(v.nullable(v.array(NetworkSettingsResourceSchema))),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceName:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceType: v.string(),
          resourceName: v.string(),
          id: v.optional(v.nullable(v.string())),
          location: v.optional(v.nullable(v.string())),
          name: v.optional(v.nullable(v.string())),
          properties: v.optional(NetworkSettingsResourcePropertiesSchema),
          provisioningState: v.optional(v.nullable(v.string())),
          tags: v.optional(v.nullable(v.record(v.string(), v.string()))),
          type: v.optional(v.nullable(v.string())),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceName:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceType: v.string(),
          resourceName: v.string(),
          id: v.optional(v.nullable(v.string())),
          location: v.optional(v.nullable(v.string())),
          name: v.optional(v.nullable(v.string())),
          properties: v.optional(NetworkSettingsResourcePropertiesSchema),
          provisioningState: v.optional(v.nullable(v.string())),
          tags: v.optional(v.nullable(v.record(v.string(), v.string()))),
          type: v.optional(v.nullable(v.string())),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceName:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceType: v.string(),
          resourceName: v.string(),
          id: v.optional(v.nullable(v.string())),
          location: v.optional(v.nullable(v.string())),
          name: v.optional(v.nullable(v.string())),
          properties: v.optional(NetworkSettingsResourcePropertiesSchema),
          provisioningState: v.optional(v.nullable(v.string())),
          tags: v.optional(v.nullable(v.record(v.string(), v.string()))),
          type: v.optional(v.nullable(v.string())),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceCreationCompleted:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceType: v.string(),
          resourceName: v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceCreationValidate:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceType: v.string(),
          resourceName: v.string(),
          id: v.optional(v.nullable(v.string())),
          location: v.optional(v.nullable(v.string())),
          name: v.optional(v.nullable(v.string())),
          properties: v.optional(NetworkSettingsResourcePropertiesSchema),
          provisioningState: v.optional(v.nullable(v.string())),
          tags: v.optional(v.nullable(v.record(v.string(), v.string()))),
          type: v.optional(v.nullable(v.string())),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceDeletionCompleted:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceType: v.string(),
          resourceName: v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceDeletionValidate:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceType: v.string(),
          resourceName: v.string(),
          id: v.optional(v.nullable(v.string())),
          location: v.optional(v.nullable(v.string())),
          name: v.optional(v.nullable(v.string())),
          properties: v.optional(NetworkSettingsResourcePropertiesSchema),
          provisioningState: v.optional(v.nullable(v.string())),
          tags: v.optional(v.nullable(v.record(v.string(), v.string()))),
          type: v.optional(v.nullable(v.string())),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourcePatchCompleted:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceType: v.string(),
          resourceName: v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourcePatchValidate:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceType: v.string(),
          resourceName: v.string(),
          id: v.optional(v.nullable(v.string())),
          location: v.optional(v.nullable(v.string())),
          name: v.optional(v.nullable(v.string())),
          properties: v.optional(NetworkSettingsResourcePropertiesSchema),
          provisioningState: v.optional(v.nullable(v.string())),
          tags: v.optional(v.nullable(v.record(v.string(), v.string()))),
          type: v.optional(v.nullable(v.string())),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersGitHubNetworkResourceTypeResourceNameResourceReadBegin:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceType: v.string(),
          resourceName: v.string(),
          id: v.optional(v.nullable(v.string())),
          location: v.optional(v.nullable(v.string())),
          name: v.optional(v.nullable(v.string())),
          properties: v.optional(NetworkSettingsResourcePropertiesSchema),
          provisioningState: v.optional(v.nullable(v.string())),
          tags: v.optional(v.nullable(v.record(v.string(), v.string()))),
          type: v.optional(v.nullable(v.string())),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceReadBegin:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          value: v.optional(v.nullable(v.array(PlanResourceSchema))),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceName:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          id: v.optional(v.nullable(v.string())),
          identity: v.optional(PlanResourceIdentitySchema),
          location: v.optional(v.nullable(v.string())),
          name: v.optional(v.nullable(v.string())),
          properties: v.optional(PlanResourcePropertiesSchema),
          provisioningState: v.optional(v.nullable(v.string())),
          tags: v.optional(v.nullable(v.record(v.string(), v.string()))),
          type: v.optional(v.nullable(v.string())),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteAllCodespaces:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          expiration: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteAllEnvironments:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          expiration: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadAllCodespaces:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          expiration: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadAllEnvironments:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          expiration: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameReadDelegates:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceCreationCompleted:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceCreationValidate:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          id: v.optional(v.nullable(v.string())),
          identity: v.optional(PlanResourceIdentitySchema),
          location: v.optional(v.nullable(v.string())),
          name: v.optional(v.nullable(v.string())),
          properties: v.optional(PlanResourcePropertiesSchema),
          provisioningState: v.optional(v.nullable(v.string())),
          tags: v.optional(v.nullable(v.record(v.string(), v.string()))),
          type: v.optional(v.nullable(v.string())),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceDeletionValidate:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourcePatchCompleted:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          identity: v.optional(PlanResourceIdentitySchema),
          properties: v.optional(PlanResourcePropertiesSchema),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourcePatchValidate:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          identity: v.optional(PlanResourceIdentitySchema),
          properties: v.optional(PlanResourcePropertiesSchema),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameResourceReadBegin:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          id: v.optional(v.nullable(v.string())),
          identity: v.optional(PlanResourceIdentitySchema),
          location: v.optional(v.nullable(v.string())),
          name: v.optional(v.nullable(v.string())),
          properties: v.optional(PlanResourcePropertiesSchema),
          provisioningState: v.optional(v.nullable(v.string())),
          tags: v.optional(v.nullable(v.record(v.string(), v.string()))),
          type: v.optional(v.nullable(v.string())),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteCodespaces:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          expiration: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteDelegates:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          environmentIds: v.optional(v.nullable(v.array(v.string()))),
          expiration: v.optional(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          identity: v.optional(DelegateIdentitySchema),
          portNumbers: v.optional(
            v.nullable(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            ),
          ),
          scope: v.optional(v.nullable(v.string())),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftCodespacesPlansResourceNameWriteEnvironments:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          expiration: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceReadBegin:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          value: v.optional(v.nullable(v.array(PlanResourceSchema))),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceName:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          id: v.optional(v.nullable(v.string())),
          identity: v.optional(PlanResourceIdentitySchema),
          location: v.optional(v.nullable(v.string())),
          name: v.optional(v.nullable(v.string())),
          properties: v.optional(PlanResourcePropertiesSchema),
          provisioningState: v.optional(v.nullable(v.string())),
          tags: v.optional(v.nullable(v.record(v.string(), v.string()))),
          type: v.optional(v.nullable(v.string())),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteAllCodespaces:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          expiration: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteAllEnvironments:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          expiration: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadAllCodespaces:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          expiration: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadAllEnvironments:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          expiration: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameReadDelegates:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceCreationCompleted:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceCreationValidate:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          id: v.optional(v.nullable(v.string())),
          identity: v.optional(PlanResourceIdentitySchema),
          location: v.optional(v.nullable(v.string())),
          name: v.optional(v.nullable(v.string())),
          properties: v.optional(PlanResourcePropertiesSchema),
          provisioningState: v.optional(v.nullable(v.string())),
          tags: v.optional(v.nullable(v.record(v.string(), v.string()))),
          type: v.optional(v.nullable(v.string())),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceDeletionValidate:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourcePatchCompleted:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          identity: v.optional(PlanResourceIdentitySchema),
          properties: v.optional(PlanResourcePropertiesSchema),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourcePatchValidate:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          identity: v.optional(PlanResourceIdentitySchema),
          properties: v.optional(PlanResourcePropertiesSchema),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameResourceReadBegin:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          id: v.optional(v.nullable(v.string())),
          identity: v.optional(PlanResourceIdentitySchema),
          location: v.optional(v.nullable(v.string())),
          name: v.optional(v.nullable(v.string())),
          properties: v.optional(PlanResourcePropertiesSchema),
          provisioningState: v.optional(v.nullable(v.string())),
          tags: v.optional(v.nullable(v.record(v.string(), v.string()))),
          type: v.optional(v.nullable(v.string())),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteCodespaces:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          expiration: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteDelegates:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          environmentIds: v.optional(v.nullable(v.array(v.string()))),
          expiration: v.optional(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          identity: v.optional(DelegateIdentitySchema),
          portNumbers: v.optional(
            v.nullable(
              v.array(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            ),
          ),
          scope: v.optional(v.nullable(v.string())),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupsResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameWriteEnvironments:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
          expiration: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupProvidersMicrosoftCodespacesPlansResourceNameDeleteDelegates:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiV1SubscriptionsSubscriptionIdResourceGroupProvidersMicrosoftVSOnlinePlansResourceNameDeleteDelegates:
    t.procedure
      .input(
        v.object({
          subscriptionId: v.string(),
          resourceGroup: v.string(),
          resourceName: v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiV1TenantTenantIdPoolPoolName: t.procedure
    .input(
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolName: v.string(),
      }),
    )
    .output(PoolResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TenantTenantIdPoolPoolName: t.procedure
    .input(
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolName: v.string(),
        domainUserCredentials: v.optional(DomainUserCredentialsSchema),
        hotPoolSettings: v.optional(HotPoolSettingsSchema),
        poolGroupName: v.string(),
        tags: v.optional(v.nullable(v.record(v.string(), v.string()))),
        userGroupName: v.optional(v.nullable(v.string())),
        vmSpecs: VMSpecsSchema,
      }),
    )
    .output(PoolResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TenantTenantIdPoolPoolName: t.procedure
    .input(
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolName: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1TenantTenantIdPoolPoolName: t.procedure
    .input(
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolName: v.string(),
        domainUserCredentials: v.optional(DomainUserCredentialsSchema),
        hotPoolSettings: v.optional(HotPoolSettingsSchema),
        poolGroupName: v.string(),
        tags: v.optional(v.nullable(v.record(v.string(), v.string()))),
        userGroupName: v.optional(v.nullable(v.string())),
        vmSpecs: VMSpecsSchema,
      }),
    )
    .output(PoolResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TenantTenantIdPoolGroupPoolGroupName: t.procedure
    .input(
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolGroupName: v.string(),
      }),
    )
    .output(PoolGroupResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TenantTenantIdPoolGroupPoolGroupName: t.procedure
    .input(
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolGroupName: v.string(),
        displayName: v.string(),
        region: AzureLocationSchema,
        tags: v.optional(v.nullable(v.record(v.string(), v.string()))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TenantTenantIdPoolGroupPoolGroupName: t.procedure
    .input(
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolGroupName: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1TenantTenantIdPoolGroupPoolGroupName: t.procedure
    .input(
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolGroupName: v.string(),
        displayName: v.string(),
        tags: v.optional(v.nullable(v.record(v.string(), v.string()))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TenantTenantIdPoolPoolNameVm: t.procedure
    .input(
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolName: v.string(),
      }),
    )
    .output(v.array(VMResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TenantTenantIdPoolPoolNameVmVmName: t.procedure
    .input(
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolName: v.string(),
        vmName: v.string(),
      }),
    )
    .output(VMResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TenantTenantIdPoolPoolNameVmVmName: t.procedure
    .input(
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolName: v.string(),
        vmName: v.string(),
        user: UserIdentitySchema,
      }),
    )
    .output(VMResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TenantTenantIdPoolPoolNameVmVmName: t.procedure
    .input(
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolName: v.string(),
        vmName: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TenantTenantIdPoolPoolNameVmVmNameStart: t.procedure
    .input(
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolName: v.string(),
        vmName: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1TenantTenantIdPoolPoolNameVmVmNameStop: t.procedure
    .input(
      v.object({
        tenantId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        poolName: v.string(),
        vmName: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2PrebuildsDelete: t.procedure.input(DeletePrebuildTemplatesBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV2PrebuildsRepositoryRepoIdBranchBranchName: t.procedure
    .input(
      v.object({
        repoId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        branchName: v.string(),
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
        v.object({
          repoId: v.string(),
          branchName: v.string(),
          prebuildHash: v.string(),
          location: v.string(),
          devContainerPath: v.string(),
          storageType: v.optional(StorageTypeSchema),
          fastPathEnabled: v.optional(v.boolean()),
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
    .input(
      v.object({
        templateId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        isSuccess: v.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
