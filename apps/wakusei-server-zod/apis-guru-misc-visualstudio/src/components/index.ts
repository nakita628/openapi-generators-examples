import * as z from 'zod'

export const PrivacyEnumSchema = z.union([
  z.literal('0 (Private)'),
  z.literal('1 (Public)'),
  z.literal('2 (Org)'),
])

export type PrivacyEnumSchema = z.infer<typeof PrivacyEnumSchema>

export const TunnelTypeSchema = z.union([z.literal('0 (Basis)'), z.literal('1 (Liveshare)')])

export type TunnelTypeSchema = z.infer<typeof TunnelTypeSchema>

export const AddForwardedPortSettingsSchema = z.strictObject({
  privacy: PrivacyEnumSchema.exactOptional(),
  tunnelType: TunnelTypeSchema.exactOptional(),
})

export type AddForwardedPortSettingsSchema = z.infer<typeof AddForwardedPortSettingsSchema>

export const AgentResponseSchema = z.strictObject({
  assetUri: z.string().nullable().exactOptional(),
  family: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
})

export type AgentResponseSchema = z.infer<typeof AgentResponseSchema>

export const AvailableSettingsResultSchema = z.strictObject({
  sku: z.array(z.string()).nullable().exactOptional(),
})

export type AvailableSettingsResultSchema = z.infer<typeof AvailableSettingsResultSchema>

export const AzureLocationSchema = z.union([
  z.literal('101 (EastAsia)'),
  z.literal('102 (SouthEastAsia)'),
  z.literal('201 (AustraliaCentral)'),
  z.literal('202 (AustraliaCentral2)'),
  z.literal('203 (AustraliaEast)'),
  z.literal('205 (AustraliaSouthEast)'),
  z.literal('301 (BrazilSouth)'),
  z.literal('401 (CanadaCentral)'),
  z.literal('402 (CanadaEast)'),
  z.literal('501 (NorthEurope)'),
  z.literal('502 (WestEurope)'),
  z.literal('601 (FranceCentral)'),
  z.literal('602 (FranceSouth)'),
  z.literal('701 (CentralIndia)'),
  z.literal('702 (SouthIndia)'),
  z.literal('703 (WestIndia)'),
  z.literal('801 (JapanEast)'),
  z.literal('802 (JapanWest)'),
  z.literal('901 (KoreaCentral)'),
  z.literal('902 (KoreaSouth)'),
  z.literal('1001 (SouthAfricaNorth)'),
  z.literal('1002 (SouthAfricaWest)'),
  z.literal('1201 (UaeCentral)'),
  z.literal('1202 (UaeNorth)'),
  z.literal('1401 (UkSouth)'),
  z.literal('1402 (UkWest)'),
  z.literal('1501 (CentralUs)'),
  z.literal('1502 (EastUs)'),
  z.literal('1503 (EastUs2)'),
  z.literal('1504 (NorthCentralUs)'),
  z.literal('1505 (SouthCentralUs)'),
  z.literal('1506 (WestCentralUs)'),
  z.literal('1507 (WestUs)'),
  z.literal('1508 (WestUs2)'),
  z.literal('1509 (WestUs3)'),
  z.literal('1601 (CentralUsEuap)'),
  z.literal('1602 (EastUs2Euap)'),
  z.literal('1701 (SwitzerlandNorth)'),
  z.literal('1702 (SwitzerlandWest)'),
  z.literal('1801 (GermanyNorth)'),
  z.literal('1802 (GermanyWestCentral)'),
  z.literal('1901 (NorwayWest)'),
  z.literal('1902 (NorwayEast)'),
])

export type AzureLocationSchema = z.infer<typeof AzureLocationSchema>

export const VsoPlanInfoSchema = z.strictObject({
  location: AzureLocationSchema.exactOptional(),
  name: z.string().nullable().exactOptional(),
  providerNamespace: z.string().nullable().exactOptional(),
  resourceGroup: z.string().nullable().exactOptional(),
  resourceId: z.string().nullable().meta({ readOnly: true }).exactOptional(),
  subscription: z.string().nullable().exactOptional(),
})

export type VsoPlanInfoSchema = z.infer<typeof VsoPlanInfoSchema>

export const CloudEnvironmentStateSchema = z.union([
  z.literal('0 (None)'),
  z.literal('1 (Created)'),
  z.literal('2 (Queued)'),
  z.literal('3 (Provisioning)'),
  z.literal('4 (Available)'),
  z.literal('5 (Awaiting)'),
  z.literal('6 (Unavailable)'),
  z.literal('7 (Deleted)'),
  z.literal('8 (Moved)'),
  z.literal('9 (Shutdown)'),
  z.literal('10 (Archived)'),
  z.literal('11 (Starting)'),
  z.literal('12 (ShuttingDown)'),
  z.literal('13 (Failed)'),
  z.literal('14 (Exporting)'),
  z.literal('15 (Updating)'),
  z.literal('16 (Rebuilding)'),
])

export type CloudEnvironmentStateSchema = z.infer<typeof CloudEnvironmentStateSchema>

export const ComputeUsageDetailSchema = z.strictObject({
  sku: z.string().nullable().exactOptional(),
  usage: z.number().exactOptional(),
})

export type ComputeUsageDetailSchema = z.infer<typeof ComputeUsageDetailSchema>

export const StorageUsageDetailSchema = z.strictObject({
  size: z.int32().exactOptional(),
  sizeInKB: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  sku: z.string().nullable().exactOptional(),
  usage: z.number().exactOptional(),
})

export type StorageUsageDetailSchema = z.infer<typeof StorageUsageDetailSchema>

export const ResourceUsageDetailSchema = z.strictObject({
  compute: z.array(ComputeUsageDetailSchema).nullable().exactOptional(),
  storage: z.array(StorageUsageDetailSchema).nullable().exactOptional(),
})

export type ResourceUsageDetailSchema = z.infer<typeof ResourceUsageDetailSchema>

export const SkuSchema = z.strictObject({
  name: z.string().nullable().exactOptional(),
  tier: z.string().nullable().exactOptional(),
})

export type SkuSchema = z.infer<typeof SkuSchema>

export const EnvironmentUsageSchema = z.strictObject({
  endState: CloudEnvironmentStateSchema.exactOptional(),
  id: z.string().nullable().exactOptional(),
  resourceUsage: ResourceUsageDetailSchema.exactOptional(),
  sku: SkuSchema.exactOptional(),
})

export type EnvironmentUsageSchema = z.infer<typeof EnvironmentUsageSchema>

export const BillSummarySchema = z.strictObject({
  billGenerationTime: z.iso.datetime({ offset: true }).exactOptional(),
  environmentId: z.string().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  location: AzureLocationSchema.exactOptional(),
  partitionKey: z.string().nullable().exactOptional(),
  periodEnd: z.iso.datetime({ offset: true }).exactOptional(),
  periodStart: z.iso.datetime({ offset: true }).exactOptional(),
  plan: VsoPlanInfoSchema.exactOptional(),
  usage: z.record(z.string(), z.number()).nullable().meta({ deprecated: true }).exactOptional(),
  usageDetail: z.array(EnvironmentUsageSchema).nullable().exactOptional(),
})

export type BillSummarySchema = z.infer<typeof BillSummarySchema>

export const BillableOwnerTypeSchema = z.union([
  z.literal('0 (User)'),
  z.literal('1 (Organization)'),
])

export type BillableOwnerTypeSchema = z.infer<typeof BillableOwnerTypeSchema>

export const BillableOwnerBodySchema = z.strictObject({
  id: z.string().nullable().exactOptional(),
  login: z.string().nullable().exactOptional(),
  type: BillableOwnerTypeSchema.exactOptional(),
})

export type BillableOwnerBodySchema = z.infer<typeof BillableOwnerBodySchema>

export const BillingPropertiesSchema = z.strictObject({
  billingType: z.string().nullable().exactOptional(),
  channelType: z.string().nullable().exactOptional(),
  paymentType: z.string().nullable().exactOptional(),
  tier: z.string().nullable().exactOptional(),
  workloadType: z.string().nullable().exactOptional(),
})

export type BillingPropertiesSchema = z.infer<typeof BillingPropertiesSchema>

export const ChangeResourceDeletionRequestBodySchema = z.strictObject({
  comment: z.string().nullable().exactOptional(),
  enabled: z.boolean().exactOptional(),
  poolCode: z.string().nullable().exactOptional(),
  poolType: z.string().nullable().exactOptional(),
  region: z.string().nullable().exactOptional(),
})

export type ChangeResourceDeletionRequestBodySchema = z.infer<
  typeof ChangeResourceDeletionRequestBodySchema
>

export const UserIdentitySchema = z.strictObject({ userPrincipalName: z.string() })

export type UserIdentitySchema = z.infer<typeof UserIdentitySchema>

export const ClaimVMBodySchema = z.strictObject({ user: UserIdentitySchema })

export type ClaimVMBodySchema = z.infer<typeof ClaimVMBodySchema>

export const ClientUsageDataSchema = z.strictObject({
  activeMinutes: z.int32().exactOptional(),
  lastActivity: z.iso.datetime({ offset: true }).exactOptional(),
})

export type ClientUsageDataSchema = z.infer<typeof ClientUsageDataSchema>

export const ClientUsageSessionSchema = z.strictObject({
  sessionId: z.string().nullable().exactOptional(),
  usageData: z.record(z.string(), ClientUsageDataSchema).nullable().exactOptional(),
})

export type ClientUsageSessionSchema = z.infer<typeof ClientUsageSessionSchema>

export const CloudEnvironmentFolderBodySchema = z.strictObject({
  recentFolderPaths: z.array(z.string()).nullable().exactOptional(),
})

export type CloudEnvironmentFolderBodySchema = z.infer<typeof CloudEnvironmentFolderBodySchema>

export const TunnelPropertiesSchema = z.strictObject({
  clusterId: z.string().nullable().exactOptional(),
  connectAccessToken: z.string().nullable().exactOptional(),
  domain: z.string().nullable().exactOptional(),
  managePortsAccessToken: z.string().nullable().exactOptional(),
  serviceUri: z.string().nullable().exactOptional(),
  tunnelId: z.string().nullable().exactOptional(),
  tunnelName: z.string().nullable().exactOptional(),
})

export type TunnelPropertiesSchema = z.infer<typeof TunnelPropertiesSchema>

export const ConnectionInfoBodySchema = z.strictObject({
  connectionServiceUri: z.string().nullable().exactOptional(),
  connectionSessionId: z.string().nullable().exactOptional(),
  connectionSessionPath: z.string().nullable().exactOptional(),
  hostPublicKeys: z.array(z.string()).nullable().exactOptional(),
  relayEndpoint: z.string().nullable().exactOptional(),
  relaySasToken: z.string().nullable().exactOptional(),
  sessionToken: z.string().nullable().exactOptional(),
  tunnelProperties: TunnelPropertiesSchema.exactOptional(),
})

export type ConnectionInfoBodySchema = z.infer<typeof ConnectionInfoBodySchema>

export const ContainerInfoBodySchema = z.strictObject({
  id: z.string().nullable().exactOptional(),
  schemaVersion: z.string().nullable().exactOptional(),
})

export type ContainerInfoBodySchema = z.infer<typeof ContainerInfoBodySchema>

export const FailoverDetailsSchema = z.strictObject({
  failoverEnabled: z.boolean().exactOptional(),
  failoverRegion: AzureLocationSchema.exactOptional(),
})

export type FailoverDetailsSchema = z.infer<typeof FailoverDetailsSchema>

export const GitStatusSchema = z.strictObject({
  ahead: z.int32().exactOptional(),
  behind: z.int32().exactOptional(),
  branch: z.string().nullable().exactOptional(),
  commit: z.string().nullable().exactOptional(),
  hasUncommittedChanges: z.boolean().exactOptional(),
  hasUnpushedChanges: z.boolean().exactOptional(),
  noGitRepo: z.boolean().exactOptional(),
})

export type GitStatusSchema = z.infer<typeof GitStatusSchema>

export const ConsumerTypeSchema = z.union([
  z.literal('0 (None)'),
  z.literal('1 (System)'),
  z.literal('2 (Trusted)'),
  z.literal('4 (Neutral)'),
  z.literal('8 (Untrusted)'),
  z.literal('9 (Test)'),
])

export type ConsumerTypeSchema = z.infer<typeof ConsumerTypeSchema>

export const RuntimeConstraintsBodySchema = z.strictObject({
  allowedPortPrivacySettings: z.array(PrivacyEnumSchema).nullable().exactOptional(),
  imageAllowList: z.array(z.string()).nullable().exactOptional(),
})

export type RuntimeConstraintsBodySchema = z.infer<typeof RuntimeConstraintsBodySchema>

export const GitConfigOptionsBodySchema = z.strictObject({
  userEmail: z.string().nullable().exactOptional(),
  userName: z.string().nullable().exactOptional(),
})

export type GitConfigOptionsBodySchema = z.infer<typeof GitConfigOptionsBodySchema>

export const RepositoryInfoBodySchema = z.strictObject({
  branchName: z.string().nullable().exactOptional(),
  commitId: z.string().nullable().exactOptional(),
  createType: z.string().nullable().exactOptional(),
  diskUsage: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  owner: z.string().nullable().exactOptional(),
  prebuildHash: z.string().nullable().exactOptional(),
  repoId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type RepositoryInfoBodySchema = z.infer<typeof RepositoryInfoBodySchema>

export const SeedInfoBodySchema = z.strictObject({
  cloneUrl: z.string().nullable().exactOptional(),
  gitConfig: GitConfigOptionsBodySchema.exactOptional(),
  recurseClone: z.boolean().exactOptional(),
  repository: RepositoryInfoBodySchema.exactOptional(),
  seedMoniker: z.string().nullable().exactOptional(),
  seedType: z.string().nullable().exactOptional(),
})

export type SeedInfoBodySchema = z.infer<typeof SeedInfoBodySchema>

export const SubscriptionDataSchema = z.strictObject({
  computeQuota: z.int32().exactOptional(),
  computeUsage: z.int32().exactOptional(),
  subscriptionId: z.string().nullable().exactOptional(),
  subscriptionState: z.string().nullable().exactOptional(),
})

export type SubscriptionDataSchema = z.infer<typeof SubscriptionDataSchema>

export const CloudEnvironmentResultSchema = z.strictObject({
  accessToken: z.string().nullable().exactOptional(),
  active: z.iso.datetime({ offset: true }).exactOptional(),
  autoShutdownDelayMinutes: z.int32().exactOptional(),
  billableOwnerType: BillableOwnerTypeSchema.exactOptional(),
  clientUsage: ClientUsageSessionSchema.exactOptional(),
  connection: ConnectionInfoBodySchema.exactOptional(),
  container: ContainerInfoBodySchema.exactOptional(),
  containerImage: z.string().nullable().exactOptional(),
  createFromPrebuild: z.boolean().exactOptional(),
  created: z.iso.datetime({ offset: true }).exactOptional(),
  displayStorageUtilizationInKb: z.boolean().exactOptional(),
  exportedBlobUrl: z.string().nullable().exactOptional(),
  failoverDetails: FailoverDetailsSchema.exactOptional(),
  features: z.record(z.string(), z.string().nullable()).nullable().exactOptional(),
  friendlyName: z.string().nullable().exactOptional(),
  gitStatus: GitStatusSchema.exactOptional(),
  id: z.string().nullable().exactOptional(),
  lastStateUpdateReason: z.string().nullable().exactOptional(),
  lastUsed: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  location: z.string().nullable().exactOptional(),
  organizationId: z.string().nullable().exactOptional(),
  ownerId: z.string().nullable().exactOptional(),
  planId: z.string().nullable().exactOptional(),
  platform: z.string().nullable().exactOptional(),
  portForwardingConnection: ConnectionInfoBodySchema.exactOptional(),
  prebuildType: z.string().nullable().exactOptional(),
  recentFolders: z.array(z.string()).nullable().exactOptional(),
  resourceTier: ConsumerTypeSchema.exactOptional(),
  runtimeConstraints: RuntimeConstraintsBodySchema.exactOptional(),
  seed: SeedInfoBodySchema.exactOptional(),
  skuDisplayName: z.string().nullable().exactOptional(),
  skuName: z.string().nullable().exactOptional(),
  state: z.string().nullable().exactOptional(),
  storageUtilizationInKb: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  subscriptionData: SubscriptionDataSchema.exactOptional(),
  templateStatus: z.string().nullable().exactOptional(),
  type: z.string().nullable().exactOptional(),
  updated: z.iso.datetime({ offset: true }).exactOptional(),
})

export type CloudEnvironmentResultSchema = z.infer<typeof CloudEnvironmentResultSchema>

export const CollectedDataSchema = z.strictObject({
  environmentId: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  parentActivityId: z.string().nullable().exactOptional(),
  timestamp: z.iso.datetime({ offset: true }).exactOptional(),
})

export type CollectedDataSchema = z.infer<typeof CollectedDataSchema>

export const ContainerInfoSchema = z.strictObject({
  id: z.string().nullable().exactOptional(),
  imageName: z.string().nullable().exactOptional(),
  schemaVersion: z.string().nullable().exactOptional(),
})

export type ContainerInfoSchema = z.infer<typeof ContainerInfoSchema>

export const ExperimentalFeaturesBodySchema = z.strictObject({
  enableDynamicHttpsDetection: z.boolean().exactOptional(),
  queueResourceAllocation: z.boolean().exactOptional(),
  usePrebuildFastPathIfAvailable: z.boolean().exactOptional(),
  usePrebuiltImages: z.boolean().exactOptional(),
  useStorageV2: z.boolean().exactOptional(),
})

export type ExperimentalFeaturesBodySchema = z.infer<typeof ExperimentalFeaturesBodySchema>

export const IdentityBodySchema = z.strictObject({
  displayName: z.string().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  userName: z.string().nullable().exactOptional(),
})

export type IdentityBodySchema = z.infer<typeof IdentityBodySchema>

export const NetmonCorrelationDataBodySchema = z.strictObject({
  billableOwnerCreatedAt: z.string().nullable().exactOptional(),
  billableOwnerDatabaseId: z.string().nullable().exactOptional(),
  billableOwnerGlobalRelayId: z.string().nullable().exactOptional(),
  billableOwnerPlan: z.string().nullable().exactOptional(),
  ownerCreatedAt: z.string().nullable().exactOptional(),
  ownerDatabaseId: z.string().nullable().exactOptional(),
  ownerGlobalRelayId: z.string().nullable().exactOptional(),
  ownerPlan: z.string().nullable().exactOptional(),
  repositoryCreatedAt: z.string().nullable().exactOptional(),
  repositoryDatabaseId: z.string().nullable().exactOptional(),
  repositoryGlobalRelayId: z.string().nullable().exactOptional(),
  repositoryPrivate: z.boolean().exactOptional(),
})

export type NetmonCorrelationDataBodySchema = z.infer<typeof NetmonCorrelationDataBodySchema>

export const PersonalizationInfoBodySchema = z.strictObject({
  dotfilesInstallCommand: z.string().nullable().exactOptional(),
  dotfilesRepository: z.string().nullable().exactOptional(),
  dotfilesTargetPath: z.string().nullable().exactOptional(),
})

export type PersonalizationInfoBodySchema = z.infer<typeof PersonalizationInfoBodySchema>

export const SecretTypeSchema = z.union([
  z.literal('1 (EnvironmentVariable)'),
  z.literal('2 (ContainerRegistry)'),
])

export type SecretTypeSchema = z.infer<typeof SecretTypeSchema>

export const SecretDataBodySchema = z.strictObject({
  name: z.string().nullable().exactOptional(),
  type: SecretTypeSchema.exactOptional(),
  value: z.string().min(1).max(65536).nullable().exactOptional(),
})

export type SecretDataBodySchema = z.infer<typeof SecretDataBodySchema>

export const CreateCloudEnvironmentBodySchema = z.strictObject({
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
})

export type CreateCloudEnvironmentBodySchema = z.infer<typeof CreateCloudEnvironmentBodySchema>

export const PrebuildEnvironmentOptionsSchema = z.strictObject({
  correlationId: z.string().nullable().exactOptional(),
})

export type PrebuildEnvironmentOptionsSchema = z.infer<typeof PrebuildEnvironmentOptionsSchema>

export const CreateEnvironmentPoolResourceBodySchema = z.strictObject({
  environmentOptions: PrebuildEnvironmentOptionsSchema.exactOptional(),
  secrets: z.array(SecretDataBodySchema).nullable().exactOptional(),
})

export type CreateEnvironmentPoolResourceBodySchema = z.infer<
  typeof CreateEnvironmentPoolResourceBodySchema
>

export const CreateEnvironmentStateChangeBodySchema = z.strictObject({
  newValue: CloudEnvironmentStateSchema.exactOptional(),
  oldValue: CloudEnvironmentStateSchema.exactOptional(),
  time: z.iso.datetime({ offset: true }).nullable().exactOptional(),
})

export type CreateEnvironmentStateChangeBodySchema = z.infer<
  typeof CreateEnvironmentStateChangeBodySchema
>

export const DomainUserCredentialsSchema = z.strictObject({
  domain: z.string(),
  organizationalUnit: z.string().nullable().exactOptional(),
  passwordSecretIdentifier: z.string(),
  userName: z.string(),
})

export type DomainUserCredentialsSchema = z.infer<typeof DomainUserCredentialsSchema>

export const HotPoolSettingsSchema = z.strictObject({ size: z.int32().exactOptional() })

export type HotPoolSettingsSchema = z.infer<typeof HotPoolSettingsSchema>

export const VMDiskTypeSchema = z.union([
  z.literal('0 (StandardHDD)'),
  z.literal('1 (StandardSSD)'),
  z.literal('2 (PremiumSSD)'),
])

export type VMDiskTypeSchema = z.infer<typeof VMDiskTypeSchema>

export const VMSpecsSchema = z.strictObject({
  diskType: VMDiskTypeSchema,
  imageResourceId: z.string(),
  size: z.string(),
  subnetResourceId: z.string(),
})

export type VMSpecsSchema = z.infer<typeof VMSpecsSchema>

export const CreateOrUpdatePoolBodySchema = z.strictObject({
  domainUserCredentials: DomainUserCredentialsSchema.exactOptional(),
  hotPoolSettings: HotPoolSettingsSchema.exactOptional(),
  poolGroupName: z.string(),
  tags: z.record(z.string(), z.string()).nullable().exactOptional(),
  userGroupName: z.string().nullable().exactOptional(),
  vmSpecs: VMSpecsSchema,
})

export type CreateOrUpdatePoolBodySchema = z.infer<typeof CreateOrUpdatePoolBodySchema>

export const CreatePoolGroupBodySchema = z.strictObject({
  displayName: z.string(),
  region: AzureLocationSchema,
  tags: z.record(z.string(), z.string()).nullable().exactOptional(),
})

export type CreatePoolGroupBodySchema = z.infer<typeof CreatePoolGroupBodySchema>

export const StorageTypeSchema = z.union([z.literal('0 (V1)'), z.literal('1 (V2)')])

export type StorageTypeSchema = z.infer<typeof StorageTypeSchema>

export const PrebuildTemplateInfoSchema = z.strictObject({
  container: ContainerInfoSchema.exactOptional(),
  prebuildConfigurationId: z.string().nullable().exactOptional(),
  templateSizeInGB: z.number().exactOptional(),
  totalTimeSavingsInSeconds: z.string().nullable().exactOptional(),
  workFlowRunId: z.string().nullable().exactOptional(),
})

export type PrebuildTemplateInfoSchema = z.infer<typeof PrebuildTemplateInfoSchema>

export const CreatePrebuildTemplateBodySchema = z.strictObject({
  devContainerPath: z.string().nullable().exactOptional(),
  experimentalFeatures: ExperimentalFeaturesBodySchema.exactOptional(),
  features: z.record(z.string(), z.string().nullable()).nullable().exactOptional(),
  friendlyName: z.string(),
  planId: z.string().nullable().exactOptional(),
  seed: SeedInfoBodySchema.exactOptional(),
  storageType: StorageTypeSchema.exactOptional(),
  templateInfo: PrebuildTemplateInfoSchema.exactOptional(),
})

export type CreatePrebuildTemplateBodySchema = z.infer<typeof CreatePrebuildTemplateBodySchema>

export const CreateTemplateResultSchema = z.strictObject({
  properties: z.record(z.string(), z.string().nullable()).nullable().exactOptional(),
  sasUrl: z.string().nullable().exactOptional(),
  templateId: z.string().nullable().exactOptional(),
})

export type CreateTemplateResultSchema = z.infer<typeof CreateTemplateResultSchema>

export const DelegateIdentitySchema = z.strictObject({
  displayName: z.string().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  username: z.string().nullable().exactOptional(),
})

export type DelegateIdentitySchema = z.infer<typeof DelegateIdentitySchema>

export const DeletePrebuildTemplatesBodySchema = z.strictObject({
  branchName: z.string(),
  devContainerPath: z.string().nullable().exactOptional(),
  prebuildConfigurationId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  repoId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
})

export type DeletePrebuildTemplatesBodySchema = z.infer<typeof DeletePrebuildTemplatesBodySchema>

export const EnvironmentBillingInfoSchema = z.strictObject({
  id: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  sku: SkuSchema.exactOptional(),
  userId: z.string().nullable().exactOptional(),
})

export type EnvironmentBillingInfoSchema = z.infer<typeof EnvironmentBillingInfoSchema>

export const EnvironmentRegistrationCallbackPayloadBodySchema = z.strictObject({
  sessionId: z.string().nullable().exactOptional(),
  sessionPath: z.string().nullable().exactOptional(),
})

export type EnvironmentRegistrationCallbackPayloadBodySchema = z.infer<
  typeof EnvironmentRegistrationCallbackPayloadBodySchema
>

export const EnvironmentRegistrationCallbackBodySchema = z.strictObject({
  payload: EnvironmentRegistrationCallbackPayloadBodySchema.exactOptional(),
  type: z.string(),
})

export type EnvironmentRegistrationCallbackBodySchema = z.infer<
  typeof EnvironmentRegistrationCallbackBodySchema
>

export const EnvironmentStateChangeSchema = z.strictObject({
  environment: EnvironmentBillingInfoSchema.exactOptional(),
  id: z.string().nullable().exactOptional(),
  newValue: CloudEnvironmentStateSchema.exactOptional(),
  oldValue: CloudEnvironmentStateSchema.exactOptional(),
  partitionKey: z.string().nullable().exactOptional(),
  time: z.iso.datetime({ offset: true }).exactOptional(),
})

export type EnvironmentStateChangeSchema = z.infer<typeof EnvironmentStateChangeSchema>

export const HeartBeatBodySchema = z.strictObject({
  agentVersion: z.string().nullable().exactOptional(),
  collectedDataList: z.array(CollectedDataSchema).nullable().exactOptional(),
  environmentId: z.string().nullable().exactOptional(),
  resourceId: z.uuid().exactOptional(),
  timeStamp: z.iso.datetime({ offset: true }).exactOptional(),
})

export type HeartBeatBodySchema = z.infer<typeof HeartBeatBodySchema>

export const IssueDelegatePlanAccessTokenBodySchema = z.strictObject({
  environmentIds: z.array(z.string()).nullable().exactOptional(),
  expiration: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  identity: DelegateIdentitySchema.exactOptional(),
  portNumbers: z.array(z.int32()).nullable().exactOptional(),
  scope: z.string().nullable().exactOptional(),
})

export type IssueDelegatePlanAccessTokenBodySchema = z.infer<
  typeof IssueDelegatePlanAccessTokenBodySchema
>

export const SkuInfoResultSchema = z.strictObject({
  availableSettings: AvailableSettingsResultSchema.exactOptional(),
  displayName: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  os: z.string().nullable().exactOptional(),
})

export type SkuInfoResultSchema = z.infer<typeof SkuInfoResultSchema>

export const LocationInfoResultSchema = z.strictObject({
  skus: z.array(SkuInfoResultSchema).nullable().exactOptional(),
})

export type LocationInfoResultSchema = z.infer<typeof LocationInfoResultSchema>

export const LocationsResultSchema = z.strictObject({
  available: z.array(AzureLocationSchema).nullable().exactOptional(),
  current: AzureLocationSchema.exactOptional(),
  hostnames: z.record(z.string(), z.string().nullable()).nullable().exactOptional(),
})

export type LocationsResultSchema = z.infer<typeof LocationsResultSchema>

export const MessageCodesSchema = z.union([
  z.literal('0 (Unknown)'),
  z.literal('1 (ExceededQuota)'),
  z.literal('2 (EnvironmentNameAlreadyExists)'),
  z.literal('3 (EnvironmentDoesNotExist)'),
  z.literal('4 (ShutdownStaticEnvironment)'),
  z.literal('5 (StartStaticEnvironment)'),
  z.literal('6 (EnvironmentNotAvailable)'),
  z.literal('7 (EnvironmentNotShutdown)'),
  z.literal('8 (UnableToAllocateResources)'),
  z.literal('9 (UnableToAllocateResourcesWhileStarting)'),
  z.literal('10 (RequestedAutoShutdownDelayMinutesIsInvalid)'),
  z.literal('11 (UnableToUpdateSku)'),
  z.literal('12 (RequestedSkuIsInvalid)'),
  z.literal('13 (HeartbeatUnhealthy)'),
  z.literal('14 (StartEnvironmentGenericError)'),
  z.literal('15 (RestoringFromArchive)'),
  z.literal('16 (FilePathIsInvalid)'),
  z.literal('17 (TooManyRecentFolders)'),
  z.literal('18 (SubscriptionIsBanned)'),
  z.literal('19 (EnvironmentArchived)'),
  z.literal('20 (SubscriptionStateIsNotRegistered)'),
  z.literal('21 (FeatureDisabled)'),
  z.literal('22 (SubscriptionCannotPerformAction)'),
  z.literal('23 (InvalidLocationChange)'),
  z.literal('24 (PlanDoesNotExist)'),
  z.literal('25 (UnableToResolveEnvironmentNameConflict)'),
  z.literal('26 (ExceededSecretsQuota)'),
  z.literal('27 (InvalidPlanTenant)'),
  z.literal('28 (ExportStaticEnvironment)'),
  z.literal('29 (ExportEnvironmentGenericError)'),
  z.literal('30 (ExceededOrgDevContainerMaxLength)'),
  z.literal('31 (ActionNotAllowedInThisState)'),
  z.literal('32 (ExportRunningEnvironmentError)'),
  z.literal('34 (EnvironmentCreationIsNotAllowed)'),
  z.literal('35 (GitHubProxyError)'),
  z.literal('36 (PrebuildTemplateDeletionIsNotAllowed)'),
  z.literal('37 (TierCapacityIsUnavailable)'),
])

export type MessageCodesSchema = z.infer<typeof MessageCodesSchema>

export const NetworkSettingsResourcePropertiesSchema = z.strictObject({
  subnetId: z.string().nullable().exactOptional(),
})

export type NetworkSettingsResourcePropertiesSchema = z.infer<
  typeof NetworkSettingsResourcePropertiesSchema
>

export const NetworkSettingsResourceSchema = z.strictObject({
  id: z.string().nullable().exactOptional(),
  location: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  properties: NetworkSettingsResourcePropertiesSchema.exactOptional(),
  provisioningState: z.string().nullable().exactOptional(),
  tags: z.record(z.string(), z.string()).nullable().exactOptional(),
  type: z.string().nullable().exactOptional(),
})

export type NetworkSettingsResourceSchema = z.infer<typeof NetworkSettingsResourceSchema>

export const NetworkSettingsResourceListSchema = z.strictObject({
  value: z.array(NetworkSettingsResourceSchema).nullable().exactOptional(),
})

export type NetworkSettingsResourceListSchema = z.infer<typeof NetworkSettingsResourceListSchema>

export const NotificationDataBodySchema = z.strictObject({
  details: z.string().nullable().exactOptional(),
  displayMode: z.string().nullable().exactOptional(),
  message: z.string().nullable().exactOptional(),
  modal: z.boolean().exactOptional(),
})

export type NotificationDataBodySchema = z.infer<typeof NotificationDataBodySchema>

export const PlanResourceIdentitySchema = z.strictObject({
  principalId: z.uuid().nullable().exactOptional(),
  tenantId: z.uuid().nullable().exactOptional(),
  type: z.string().nullable().exactOptional(),
})

export type PlanResourceIdentitySchema = z.infer<typeof PlanResourceIdentitySchema>

export const PlanResourceKeyVaultPropertiesSchema = z.strictObject({
  keyName: z.string().nullable().exactOptional(),
  keyVaultUri: z.string().nullable().exactOptional(),
  keyVersion: z.string().nullable().exactOptional(),
})

export type PlanResourceKeyVaultPropertiesSchema = z.infer<
  typeof PlanResourceKeyVaultPropertiesSchema
>

export const PlanResourceEncryptionPropertiesSchema = z.strictObject({
  keySource: z.string().nullable().exactOptional(),
  keyVaultProperties: PlanResourceKeyVaultPropertiesSchema.exactOptional(),
})

export type PlanResourceEncryptionPropertiesSchema = z.infer<
  typeof PlanResourceEncryptionPropertiesSchema
>

export const VnetPropertiesSchema = z.strictObject({
  subnetId: z.string().nullable().exactOptional(),
})

export type VnetPropertiesSchema = z.infer<typeof VnetPropertiesSchema>

export const PlanResourcePropertiesSchema = z.strictObject({
  defaultCodespaceSku: z.string().nullable().exactOptional(),
  defaultEnvironmentSku: z.string().nullable().exactOptional(),
  encryption: PlanResourceEncryptionPropertiesSchema.exactOptional(),
  userId: z.string().nullable().exactOptional(),
  vnetProperties: VnetPropertiesSchema.exactOptional(),
})

export type PlanResourcePropertiesSchema = z.infer<typeof PlanResourcePropertiesSchema>

export const PlanResourceSchema = z.strictObject({
  id: z.string().nullable().exactOptional(),
  identity: PlanResourceIdentitySchema.exactOptional(),
  location: z.string().nullable().exactOptional(),
  name: z.string().nullable().exactOptional(),
  properties: PlanResourcePropertiesSchema.exactOptional(),
  provisioningState: z.string().nullable().exactOptional(),
  tags: z.record(z.string(), z.string()).nullable().exactOptional(),
  type: z.string().nullable().exactOptional(),
})

export type PlanResourceSchema = z.infer<typeof PlanResourceSchema>

export const PlanResourceHeadersSchema = z.strictObject({
  clientTenantId: z.uuid().nullable().exactOptional(),
  homeTenantId: z.uuid().nullable().exactOptional(),
  identityPrincipalId: z.uuid().nullable().exactOptional(),
  identityUrl: z.string().nullable().exactOptional(),
})

export type PlanResourceHeadersSchema = z.infer<typeof PlanResourceHeadersSchema>

export const PlanResourceListSchema = z.strictObject({
  value: z.array(PlanResourceSchema).nullable().exactOptional(),
})

export type PlanResourceListSchema = z.infer<typeof PlanResourceListSchema>

export const PlanResourceUpdateBodySchema = z.strictObject({
  identity: PlanResourceIdentitySchema.exactOptional(),
  properties: PlanResourcePropertiesSchema.exactOptional(),
})

export type PlanResourceUpdateBodySchema = z.infer<typeof PlanResourceUpdateBodySchema>

export const PrebuildModeSchema = z.union([
  z.literal('0 (None)'),
  z.literal('1 (Blob)'),
  z.literal('2 (CodespacePool)'),
  z.literal('3 (StoragePool)'),
  z.literal('4 (CodespaceAndStoragePool)'),
])

export type PrebuildModeSchema = z.infer<typeof PrebuildModeSchema>

export const PoolSchema = z.strictObject({
  poolType: PrebuildModeSchema.exactOptional(),
  skuName: z.string().nullable().exactOptional(),
  targetCount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type PoolSchema = z.infer<typeof PoolSchema>

export const PoolConfigRequestBodySchema = z.strictObject({
  comment: z.string().nullable().exactOptional(),
  maxTargetCount: z.string().nullable().exactOptional(),
  minTargetCount: z.string().nullable().exactOptional(),
  poolCode: z.string().nullable().exactOptional(),
  poolType: z.string().nullable().exactOptional(),
  region: z.string().nullable().exactOptional(),
  targetCount: z.string().nullable().exactOptional(),
})

export type PoolConfigRequestBodySchema = z.infer<typeof PoolConfigRequestBodySchema>

export const ResourceSubtypeSchema = z.union([
  z.literal('0 (Default)'),
  z.literal('2 (ShrunkBlob)'),
  z.literal('3 (FullBlob)'),
  z.literal('4 (UserParametersBlob)'),
  z.literal('5 (PrebuildHash)'),
  z.literal('6 (VnetInjected)'),
])

export type ResourceSubtypeSchema = z.infer<typeof ResourceSubtypeSchema>

export const ResourceTypeSchema = z.union([
  z.literal('1 (ComputeVM)'),
  z.literal('2 (StorageFileShare)'),
  z.literal('3 (StorageArchive)'),
  z.literal('4 (KeyVault)'),
  z.literal('5 (OSDisk)'),
  z.literal('6 (NetworkInterface)'),
  z.literal('7 (InputQueue)'),
  z.literal('8 (Snapshot)'),
  z.literal('9 (PoolQueue)'),
  z.literal('10 (VirtualNetwork)'),
  z.literal('11 (NetworkSecurityGroup)'),
  z.literal('12 (LiveShareWorkspace)'),
  z.literal('13 (BasisTunnel)'),
  z.literal('14 (StorageBlockBlob)'),
  z.literal('15 (DataDisk)'),
  z.literal('16 (PortForwardingWorkspace)'),
])

export type ResourceTypeSchema = z.infer<typeof ResourceTypeSchema>

export const PoolDefinitionInputSchema = z.strictObject({
  dimensions: z.record(z.string(), z.string().nullable()),
  isEnabled: z.boolean(),
  location: AzureLocationSchema,
  logicalSkus: z.array(z.string()).nullable().exactOptional(),
  subtype: ResourceSubtypeSchema,
  targetCount: z.int32(),
  type: ResourceTypeSchema,
})

export type PoolDefinitionInputSchema = z.infer<typeof PoolDefinitionInputSchema>

export const PoolGroupResultSchema = z.strictObject({
  displayName: z.string().nullable().exactOptional(),
  region: AzureLocationSchema.exactOptional(),
  tags: z.record(z.string(), z.string()).nullable().exactOptional(),
})

export type PoolGroupResultSchema = z.infer<typeof PoolGroupResultSchema>

export const ProvisioningStatusResultSchema = z.strictObject({
  completedSteps: z.int32().nullable().exactOptional(),
  currentStepDescription: z.string().nullable().exactOptional(),
  isReady: z.boolean().exactOptional(),
  operationStartedTimeUtc: z.string().nullable().exactOptional(),
  totalSteps: z.int32().nullable().exactOptional(),
})

export type ProvisioningStatusResultSchema = z.infer<typeof ProvisioningStatusResultSchema>

export const PoolResultSchema = z.strictObject({
  domainUserCredentials: DomainUserCredentialsSchema.exactOptional(),
  hotPoolSettings: HotPoolSettingsSchema.exactOptional(),
  poolGroupName: z.string(),
  provisioningStatus: ProvisioningStatusResultSchema.exactOptional(),
  tags: z.record(z.string(), z.string()).nullable().exactOptional(),
  userGroupName: z.string().nullable().exactOptional(),
  vmSpecs: VMSpecsSchema,
})

export type PoolResultSchema = z.infer<typeof PoolResultSchema>

export const PoolSettingsBodySchema = z.strictObject({
  branchName: z.string().nullable().exactOptional(),
  devContainerPath: z.string().nullable().exactOptional(),
  pools: z.array(PoolSchema).nullable().exactOptional(),
  repoId: z.string().nullable().exactOptional(),
  storageType: StorageTypeSchema.exactOptional(),
})

export type PoolSettingsBodySchema = z.infer<typeof PoolSettingsBodySchema>

export const PoolStatusResponseBodySchema = z.strictObject({
  allWithLatestVersion: z.boolean().exactOptional(),
  isEnvironmentPool: z.boolean().exactOptional(),
  location: z.string().nullable().exactOptional(),
  poolCode: z.string().nullable().exactOptional(),
  readyUnassignedCount: z.int32().exactOptional(),
  readyUnassignedLatestVersionCount: z.int32().exactOptional(),
  readyUnassignedNotLatestVersionAndIdleCount: z.int32().exactOptional(),
  readyUnassignedNotLatestVersionCount: z.int32().exactOptional(),
  resourceType: z.string().nullable().exactOptional(),
  sku: z.string().nullable().exactOptional(),
})

export type PoolStatusResponseBodySchema = z.infer<typeof PoolStatusResponseBodySchema>

export const PrebuildReadinessResultSchema = z.strictObject({
  branchName: z.string().nullable().exactOptional(),
  devContainerPath: z.string().nullable().exactOptional(),
  location: AzureLocationSchema.exactOptional(),
  poolSkus: z.array(z.string()).nullable().exactOptional(),
  prebuildHash: z.string().nullable().exactOptional(),
  repoId: z.string().nullable().exactOptional(),
  supportedSkus: z.array(z.string()).nullable().exactOptional(),
  templateSkus: z.array(z.string()).nullable().exactOptional(),
})

export type PrebuildReadinessResultSchema = z.infer<typeof PrebuildReadinessResultSchema>

export const PrebuildTemplateInfoResultSchema = z.strictObject({
  branchName: z.string().nullable().exactOptional(),
  commitId: z.string().nullable().exactOptional(),
  id: z.string().nullable().exactOptional(),
  isPrebuild: z.boolean().nullable().exactOptional(),
  lastUsedTime: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  logicalSkus: z.array(z.string()).nullable().exactOptional(),
  prebuildHash: z.string().nullable().exactOptional(),
  repoId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  templateStatus: z.string().nullable().exactOptional(),
})

export type PrebuildTemplateInfoResultSchema = z.infer<typeof PrebuildTemplateInfoResultSchema>

export const ProblemDetailsSchema = z
  .looseObject({
    detail: z.string().nullable().exactOptional(),
    instance: z.string().nullable().exactOptional(),
    status: z.int32().nullable().exactOptional(),
    title: z.string().nullable().exactOptional(),
    type: z.string().nullable().exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['detail', 'instance', 'status', 'title', 'type'].includes(key) ||
        z.any().safeParse(value).success,
    ),
  )

export type ProblemDetailsSchema = z.infer<typeof ProblemDetailsSchema>

export const ProfileSpecifierSchema = z.strictObject({
  oid: z.string().nullable().exactOptional(),
  provider: z.string().nullable().exactOptional(),
  tid: z.string().nullable().exactOptional(),
})

export type ProfileSpecifierSchema = z.infer<typeof ProfileSpecifierSchema>

export const SubscriptionAccountOwnerSchema = z.strictObject({
  email: z.string().nullable().exactOptional(),
  puid: z.string().nullable().exactOptional(),
})

export type SubscriptionAccountOwnerSchema = z.infer<typeof SubscriptionAccountOwnerSchema>

export const SubscriptionAdditionalPropertiesSchema = z.strictObject({
  billingProperties: BillingPropertiesSchema.exactOptional(),
  resourceProviderProperties: z.string().nullable().exactOptional(),
})

export type SubscriptionAdditionalPropertiesSchema = z.infer<
  typeof SubscriptionAdditionalPropertiesSchema
>

export const StringStringKeyValuePairSchema = z.strictObject({
  key: z.string().nullable().exactOptional(),
  value: z.string().nullable().exactOptional(),
})

export type StringStringKeyValuePairSchema = z.infer<typeof StringStringKeyValuePairSchema>

export const RPSubscriptionPropertiesSchema = z.strictObject({
  accountOwner: SubscriptionAccountOwnerSchema.exactOptional(),
  additionalProperties: SubscriptionAdditionalPropertiesSchema.exactOptional(),
  locationPlacementId: z.string().nullable().exactOptional(),
  managedByTenants: z.array(StringStringKeyValuePairSchema).nullable().exactOptional(),
  quotaId: z.string().nullable().exactOptional(),
  registeredFeatures: z.array(StringStringKeyValuePairSchema).nullable().exactOptional(),
  tenantId: z.uuid().exactOptional(),
})

export type RPSubscriptionPropertiesSchema = z.infer<typeof RPSubscriptionPropertiesSchema>

export const RPSubscriptionNotificationSchema = z.strictObject({
  properties: RPSubscriptionPropertiesSchema.exactOptional(),
  registrationDate: z.iso.datetime({ offset: true }).exactOptional(),
  state: z.string().nullable().exactOptional(),
})

export type RPSubscriptionNotificationSchema = z.infer<typeof RPSubscriptionNotificationSchema>

export const RefreshProfileTelemetryPropertiesRequestSchema = z.strictObject({
  partner: z.string().nullable().exactOptional(),
  tenantId: z.string().nullable().exactOptional(),
  userIds: z.string().nullable().exactOptional(),
})

export type RefreshProfileTelemetryPropertiesRequestSchema = z.infer<
  typeof RefreshProfileTelemetryPropertiesRequestSchema
>

export const RefreshProfileTelemetryPropertiesResponseSchema = z.strictObject({
  failed: z.array(ProfileSpecifierSchema).nullable().exactOptional(),
  succeeded: z.array(ProfileSpecifierSchema).nullable().exactOptional(),
})

export type RefreshProfileTelemetryPropertiesResponseSchema = z.infer<
  typeof RefreshProfileTelemetryPropertiesResponseSchema
>

export const ReplayBillRequestBodySchema = z.strictObject({
  endTime: z.iso.datetime({ offset: true }).exactOptional(),
  startTime: z.iso.datetime({ offset: true }).exactOptional(),
})

export type ReplayBillRequestBodySchema = z.infer<typeof ReplayBillRequestBodySchema>

export const SecretFilterTypeSchema = z.union([
  z.literal('1 (GitRepo)'),
  z.literal('2 (CodespaceName)'),
])

export type SecretFilterTypeSchema = z.infer<typeof SecretFilterTypeSchema>

export const SecretFilterBodySchema = z.strictObject({
  type: SecretFilterTypeSchema.exactOptional(),
  value: z.string().min(1).max(200).nullable().exactOptional(),
})

export type SecretFilterBodySchema = z.infer<typeof SecretFilterBodySchema>

export const SecretScopeSchema = z.union([z.literal('1 (Plan)'), z.literal('2 (User)')])

export type SecretScopeSchema = z.infer<typeof SecretScopeSchema>

export const ScopedCreateSecretBodySchema = z.strictObject({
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
})

export type ScopedCreateSecretBodySchema = z.infer<typeof ScopedCreateSecretBodySchema>

export const ScopedSecretResultBodySchema = z.strictObject({
  filters: z.array(SecretFilterBodySchema).nullable().exactOptional(),
  id: z.uuid().exactOptional(),
  lastModified: z.iso.datetime({ offset: true }).exactOptional(),
  notes: z.string().nullable().exactOptional(),
  scope: SecretScopeSchema.exactOptional(),
  secretName: z.string().nullable().exactOptional(),
  type: SecretTypeSchema.exactOptional(),
})

export type ScopedSecretResultBodySchema = z.infer<typeof ScopedSecretResultBodySchema>

export const ScopedUpdateSecretBodySchema = z.strictObject({
  filters: z.array(SecretFilterBodySchema).nullable().exactOptional(),
  notes: z.string().min(0).max(200).nullable().exactOptional(),
  scope: SecretScopeSchema.exactOptional(),
  secretName: z
    .string()
    .regex(/^(?!CLOUDENV.*$)[a-zA-Z_][a-zA-Z0-9_]{0,199}$/)
    .nullable()
    .exactOptional(),
  value: z.string().min(1).max(65536).nullable().exactOptional(),
})

export type ScopedUpdateSecretBodySchema = z.infer<typeof ScopedUpdateSecretBodySchema>

export const SystemConfigurationResponseSchema = z.strictObject({
  comment: z.string().nullable().exactOptional(),
  key: z.string().nullable().exactOptional(),
  value: z.string().nullable().exactOptional(),
})

export type SystemConfigurationResponseSchema = z.infer<typeof SystemConfigurationResponseSchema>

export const TelemetryDataSchema = z.strictObject({
  level: z.string().nullable().exactOptional(),
  message: z.string().nullable().exactOptional(),
  optionalValues: z.record(z.string(), z.string().nullable()).nullable().exactOptional(),
  time: z.string().nullable().exactOptional(),
})

export type TelemetryDataSchema = z.infer<typeof TelemetryDataSchema>

export const TenantInfoResultSchema = z.strictObject({ id: z.uuid().exactOptional() })

export type TenantInfoResultSchema = z.infer<typeof TenantInfoResultSchema>

export const TunnelPortInfoResultSchema = z.strictObject({
  portVisibility: z.string().nullable().exactOptional(),
  tunnelToken: z.string().nullable().exactOptional(),
})

export type TunnelPortInfoResultSchema = z.infer<typeof TunnelPortInfoResultSchema>

export const UnderInvestigationResponseBodySchema = z.strictObject({
  investigationStarted: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  resourceId: z.string().nullable().exactOptional(),
  underInvestigation: z.boolean().exactOptional(),
  updated: z.boolean().exactOptional(),
})

export type UnderInvestigationResponseBodySchema = z.infer<
  typeof UnderInvestigationResponseBodySchema
>

export const UnfilteredCloudEnvironmentResultSchema = z.strictObject({
  accessToken: z.string().nullable().exactOptional(),
  active: z.iso.datetime({ offset: true }).exactOptional(),
  autoShutdownDelayMinutes: z.int32().exactOptional(),
  billableOwnerType: BillableOwnerTypeSchema.exactOptional(),
  clientUsage: ClientUsageSessionSchema.exactOptional(),
  connection: ConnectionInfoBodySchema.exactOptional(),
  container: ContainerInfoBodySchema.exactOptional(),
  containerImage: z.string().nullable().exactOptional(),
  createFromPrebuild: z.boolean().exactOptional(),
  created: z.iso.datetime({ offset: true }).exactOptional(),
  displayStorageUtilizationInKb: z.boolean().exactOptional(),
  exportedBlobUrl: z.string().nullable().exactOptional(),
  failoverDetails: FailoverDetailsSchema.exactOptional(),
  features: z.record(z.string(), z.string().nullable()).nullable().exactOptional(),
  friendlyName: z.string().nullable().exactOptional(),
  gitStatus: GitStatusSchema.exactOptional(),
  id: z.string().nullable().exactOptional(),
  lastStateUpdateReason: z.string().nullable().exactOptional(),
  lastUsed: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  location: z.string().nullable().exactOptional(),
  organizationId: z.string().nullable().exactOptional(),
  ownerId: z.string().nullable().exactOptional(),
  planId: z.string().nullable().exactOptional(),
  platform: z.string().nullable().exactOptional(),
  portForwardingConnection: ConnectionInfoBodySchema.exactOptional(),
  prebuildType: z.string().nullable().exactOptional(),
  recentFolders: z.array(z.string()).nullable().exactOptional(),
  resourceTier: ConsumerTypeSchema.exactOptional(),
  runtimeConstraints: RuntimeConstraintsBodySchema.exactOptional(),
  seed: SeedInfoBodySchema.exactOptional(),
  skuDisplayName: z.string().nullable().exactOptional(),
  skuName: z.string().nullable().exactOptional(),
  state: z.string().nullable().exactOptional(),
  storageUtilizationInKb: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  subscriptionData: SubscriptionDataSchema.exactOptional(),
  templateStatus: z.string().nullable().exactOptional(),
  type: z.string().nullable().exactOptional(),
  updated: z.iso.datetime({ offset: true }).exactOptional(),
})

export type UnfilteredCloudEnvironmentResultSchema = z.infer<
  typeof UnfilteredCloudEnvironmentResultSchema
>

export const UpdateCloudEnvironmentBodySchema = z.strictObject({
  autoShutdownDelayMinutes: z.int32().nullable().exactOptional(),
  failoverDetails: FailoverDetailsSchema.exactOptional(),
  friendlyName: z.string().nullable().exactOptional(),
  planAccessToken: z.string().nullable().exactOptional(),
  planId: z.string().nullable().exactOptional(),
  skuName: z.string().nullable().exactOptional(),
})

export type UpdateCloudEnvironmentBodySchema = z.infer<typeof UpdateCloudEnvironmentBodySchema>

export const UpdatePoolGroupBodySchema = z.strictObject({
  displayName: z.string(),
  tags: z.record(z.string(), z.string()).nullable().exactOptional(),
})

export type UpdatePoolGroupBodySchema = z.infer<typeof UpdatePoolGroupBodySchema>

export const UpdatePrebuildTemplateBodySchema = z.strictObject({ isSuccess: z.boolean() })

export type UpdatePrebuildTemplateBodySchema = z.infer<typeof UpdatePrebuildTemplateBodySchema>

export const UpdatePrebuildTemplateVersionsBodySchema = z.strictObject({
  branchName: z.string(),
  devContainerPath: z.string().nullable().exactOptional(),
  maxPrebuildTemplateVersions: z.int32(),
  repoId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
})

export type UpdatePrebuildTemplateVersionsBodySchema = z.infer<
  typeof UpdatePrebuildTemplateVersionsBodySchema
>

export const UpdateSystemConfigurationBodySchema = z.strictObject({
  comment: z.string().nullable().exactOptional(),
  key: z.string().nullable().exactOptional(),
  value: z.string().nullable().exactOptional(),
})

export type UpdateSystemConfigurationBodySchema = z.infer<
  typeof UpdateSystemConfigurationBodySchema
>

export const UpdateUserSecretsRequestBodySchema = z.strictObject({
  secrets: z.array(SecretDataBodySchema).nullable().exactOptional(),
})

export type UpdateUserSecretsRequestBodySchema = z.infer<typeof UpdateUserSecretsRequestBodySchema>

export const VMConnectionTypeSchema = z.union([z.literal('0 (LiveShare)'), z.literal('1 (WVD)')])

export type VMConnectionTypeSchema = z.infer<typeof VMConnectionTypeSchema>

export const VMConnectionInfoSchema = z.strictObject({
  connectionType: VMConnectionTypeSchema.exactOptional(),
  liveShareWorkspaceId: z.string().nullable().exactOptional(),
})

export type VMConnectionInfoSchema = z.infer<typeof VMConnectionInfoSchema>

export const VMStatusSchema = z.union([
  z.literal('0 (Provisioning)'),
  z.literal('1 (Ready)'),
  z.literal('2 (Stopped)'),
  z.literal('3 (Deleted)'),
])

export type VMStatusSchema = z.infer<typeof VMStatusSchema>

export const VMResultSchema = z.strictObject({
  connection: VMConnectionInfoSchema.exactOptional(),
  provisioningStatus: ProvisioningStatusResultSchema.exactOptional(),
  status: VMStatusSchema.exactOptional(),
})

export type VMResultSchema = z.infer<typeof VMResultSchema>

export const VmLogsUploadInfoSchema = z.strictObject({
  containerName: z.string().nullable().exactOptional(),
  message: z.string().nullable().exactOptional(),
  pathInContainer: z.string().nullable().exactOptional(),
  storageUri: z.string().nullable().exactOptional(),
  vmResourceId: z.string().nullable().exactOptional(),
})

export type VmLogsUploadInfoSchema = z.infer<typeof VmLogsUploadInfoSchema>
