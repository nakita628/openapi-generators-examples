import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccountAccessSchema,
  ClientSchema,
  ConditionSchema,
  ContainerAccessSchema,
  ContainerFeaturesSchema,
  ContainerSchema,
  ContainerVersionHeaderSchema,
  ContainerVersionSchema,
  CreateBuiltInVariableResponseSchema,
  CreateContainerVersionResponseSchema,
  CustomTemplateSchema,
  DestinationSchema,
  EnvironmentSchema,
  FolderEntitiesSchema,
  FolderSchema,
  GalleryReferenceSchema,
  GetContainerSnippetResponseSchema,
  GetWorkspaceStatusResponseSchema,
  GtagConfigSchema,
  ListAccountsResponseSchema,
  ListClientsResponseSchema,
  ListContainerVersionsResponseSchema,
  ListContainersResponseSchema,
  ListDestinationsResponseSchema,
  ListEnabledBuiltInVariablesResponseSchema,
  ListEnvironmentsResponseSchema,
  ListFoldersResponseSchema,
  ListGtagConfigResponseSchema,
  ListTagsResponseSchema,
  ListTemplatesResponseSchema,
  ListTriggersResponseSchema,
  ListUserPermissionsResponseSchema,
  ListVariablesResponseSchema,
  ListWorkspacesResponseSchema,
  ListZonesResponseSchema,
  ParameterSchema,
  PublishContainerVersionResponseSchema,
  QuickPreviewResponseSchema,
  RevertBuiltInVariableResponseSchema,
  RevertZoneResponseSchema,
  SetupTagSchema,
  SyncWorkspaceResponseSchema,
  TagConsentSettingSchema,
  TagSchema,
  TeardownTagSchema,
  TriggerSchema,
  UserPermissionSchema,
  VariableFormatValueSchema,
  VariableSchema,
  WorkspaceSchema,
  ZoneBoundarySchema,
  ZoneChildContainerSchema,
  ZoneSchema,
  ZoneTypeRestrictionSchema,
} from '../components'

const t = initTRPC.create()

export const tagmanagerRouter = t.router({
  getTagmanagerV2Accounts: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        includeGoogleTags: z.boolean().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListAccountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2AccountsContainersLookup: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        destinationId: z.string().exactOptional(),
      }),
    )
    .output(ContainerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentBuiltInVariables: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListEnabledBuiltInVariablesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentBuiltInVariables: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        type: z
          .array(
            z.enum([
              'builtInVariableTypeUnspecified',
              'pageUrl',
              'pageHostname',
              'pagePath',
              'referrer',
              'event',
              'clickElement',
              'clickClasses',
              'clickId',
              'clickTarget',
              'clickUrl',
              'clickText',
              'firstPartyServingUrl',
              'formElement',
              'formClasses',
              'formId',
              'formTarget',
              'formUrl',
              'formText',
              'errorMessage',
              'errorUrl',
              'errorLine',
              'newHistoryUrl',
              'oldHistoryUrl',
              'newHistoryFragment',
              'oldHistoryFragment',
              'newHistoryState',
              'oldHistoryState',
              'historySource',
              'containerVersion',
              'debugMode',
              'randomNumber',
              'containerId',
              'appId',
              'appName',
              'appVersionCode',
              'appVersionName',
              'language',
              'osVersion',
              'platform',
              'sdkVersion',
              'deviceName',
              'resolution',
              'advertiserId',
              'advertisingTrackingEnabled',
              'htmlId',
              'environmentName',
              'ampBrowserLanguage',
              'ampCanonicalPath',
              'ampCanonicalUrl',
              'ampCanonicalHost',
              'ampReferrer',
              'ampTitle',
              'ampClientId',
              'ampClientTimezone',
              'ampClientTimestamp',
              'ampClientScreenWidth',
              'ampClientScreenHeight',
              'ampClientScrollX',
              'ampClientScrollY',
              'ampClientMaxScrollX',
              'ampClientMaxScrollY',
              'ampTotalEngagedTime',
              'ampPageViewId',
              'ampPageLoadTime',
              'ampPageDownloadTime',
              'ampGtmEvent',
              'eventName',
              'firebaseEventParameterCampaign',
              'firebaseEventParameterCampaignAclid',
              'firebaseEventParameterCampaignAnid',
              'firebaseEventParameterCampaignClickTimestamp',
              'firebaseEventParameterCampaignContent',
              'firebaseEventParameterCampaignCp1',
              'firebaseEventParameterCampaignGclid',
              'firebaseEventParameterCampaignSource',
              'firebaseEventParameterCampaignTerm',
              'firebaseEventParameterCurrency',
              'firebaseEventParameterDynamicLinkAcceptTime',
              'firebaseEventParameterDynamicLinkLinkid',
              'firebaseEventParameterNotificationMessageDeviceTime',
              'firebaseEventParameterNotificationMessageId',
              'firebaseEventParameterNotificationMessageName',
              'firebaseEventParameterNotificationMessageTime',
              'firebaseEventParameterNotificationTopic',
              'firebaseEventParameterPreviousAppVersion',
              'firebaseEventParameterPreviousOsVersion',
              'firebaseEventParameterPrice',
              'firebaseEventParameterProductId',
              'firebaseEventParameterQuantity',
              'firebaseEventParameterValue',
              'videoProvider',
              'videoUrl',
              'videoTitle',
              'videoDuration',
              'videoPercent',
              'videoVisible',
              'videoStatus',
              'videoCurrentTime',
              'scrollDepthThreshold',
              'scrollDepthUnits',
              'scrollDepthDirection',
              'elementVisibilityRatio',
              'elementVisibilityTime',
              'elementVisibilityFirstTime',
              'elementVisibilityRecentTime',
              'requestPath',
              'requestMethod',
              'clientName',
              'queryString',
              'serverPageLocationUrl',
              'serverPageLocationPath',
              'serverPageLocationHostname',
              'visitorRegion',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(CreateBuiltInVariableResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentClients: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListClientsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentClients: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        accountId: z.string().meta({ description: 'GTM Account ID.' }).exactOptional(),
        clientId: z
          .string()
          .meta({ description: 'The Client ID uniquely identifies the GTM client.' })
          .exactOptional(),
        containerId: z.string().meta({ description: 'GTM Container ID.' }).exactOptional(),
        fingerprint: z
          .string()
          .meta({
            description:
              'The fingerprint of the GTM Client as computed at storage time. This value is recomputed whenever the client is modified.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Client display name. @mutable tagmanager.accounts.containers.workspaces.clients.create @mutable tagmanager.accounts.containers.workspaces.clients.update',
          })
          .exactOptional(),
        notes: z
          .string()
          .meta({
            description:
              'User notes on how to apply this tag in the container. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
          })
          .exactOptional(),
        parameter: z
          .array(ParameterSchema)
          .meta({
            description:
              "The client's parameters. @mutable tagmanager.accounts.containers.workspaces.clients.create @mutable tagmanager.accounts.containers.workspaces.clients.update",
          })
          .exactOptional(),
        parentFolderId: z.string().meta({ description: 'Parent folder id.' }).exactOptional(),
        path: z.string().meta({ description: "GTM client's API relative path." }).exactOptional(),
        priority: z
          .int32()
          .meta({
            description:
              'Priority determines relative firing order. @mutable tagmanager.accounts.containers.workspaces.clients.create @mutable tagmanager.accounts.containers.workspaces.clients.update',
          })
          .exactOptional(),
        tagManagerUrl: z
          .string()
          .meta({ description: 'Auto generated link to the tag manager UI' })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'Client type. @mutable tagmanager.accounts.containers.workspaces.clients.create @mutable tagmanager.accounts.containers.workspaces.clients.update',
          })
          .exactOptional(),
        workspaceId: z.string().meta({ description: 'GTM Workspace ID.' }).exactOptional(),
      }),
    )
    .output(ClientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentContainers: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListContainersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentContainers: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        accountId: z.string().meta({ description: 'GTM Account ID.' }).exactOptional(),
        containerId: z
          .string()
          .meta({ description: 'The Container ID uniquely identifies the GTM Container.' })
          .exactOptional(),
        domainName: z
          .array(z.string())
          .meta({
            description:
              'List of domain names associated with the Container. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
          })
          .exactOptional(),
        features: ContainerFeaturesSchema.meta({
          description: 'Read-only Container feature set.',
        }).exactOptional(),
        fingerprint: z
          .string()
          .meta({
            description:
              'The fingerprint of the GTM Container as computed at storage time. This value is recomputed whenever the account is modified.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Container display name. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
          })
          .exactOptional(),
        notes: z
          .string()
          .meta({
            description:
              'Container Notes. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
          })
          .exactOptional(),
        path: z
          .string()
          .meta({ description: "GTM Container's API relative path." })
          .exactOptional(),
        publicId: z.string().meta({ description: 'Container Public ID.' }).exactOptional(),
        tagIds: z
          .array(z.string())
          .meta({ description: 'All Tag IDs that refer to this Container.' })
          .exactOptional(),
        tagManagerUrl: z
          .string()
          .meta({ description: 'Auto generated link to the tag manager UI' })
          .exactOptional(),
        taggingServerUrls: z
          .array(z.string())
          .meta({
            description:
              'List of server-side container URLs for the Container. If multiple URLs are provided, all URL paths must match. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
          })
          .exactOptional(),
        usageContext: z
          .array(
            z.enum([
              'usageContextUnspecified',
              'web',
              'android',
              'ios',
              'androidSdk5',
              'iosSdk5',
              'amp',
              'server',
            ]),
          )
          .meta({
            description:
              'List of Usage Contexts for the Container. Valid values include: web, android, or ios. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
          })
          .exactOptional(),
      }),
    )
    .output(ContainerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentDestinations: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
      }),
    )
    .output(ListDestinationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentDestinationsLink: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        allowUserPermissionFeatureUpdate: z.boolean().exactOptional(),
        destinationId: z.string().exactOptional(),
      }),
    )
    .output(DestinationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentEnvironments: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListEnvironmentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentEnvironments: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        accountId: z.string().meta({ description: 'GTM Account ID.' }).exactOptional(),
        authorizationCode: z
          .string()
          .meta({ description: 'The environment authorization code.' })
          .exactOptional(),
        authorizationTimestamp: z
          .string()
          .meta({ description: 'The last update time-stamp for the authorization code.' })
          .exactOptional(),
        containerId: z.string().meta({ description: 'GTM Container ID.' }).exactOptional(),
        containerVersionId: z
          .string()
          .meta({ description: 'Represents a link to a container version.' })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'The environment description. Can be set or changed only on USER type environments. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
          })
          .exactOptional(),
        enableDebug: z
          .boolean()
          .meta({
            description:
              'Whether or not to enable debug by default for the environment. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
          })
          .exactOptional(),
        environmentId: z
          .string()
          .meta({ description: 'GTM Environment ID uniquely identifies the GTM Environment.' })
          .exactOptional(),
        fingerprint: z
          .string()
          .meta({
            description:
              'The fingerprint of the GTM environment as computed at storage time. This value is recomputed whenever the environment is modified.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The environment display name. Can be set or changed only on USER type environments. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
          })
          .exactOptional(),
        path: z
          .string()
          .meta({ description: "GTM Environment's API relative path." })
          .exactOptional(),
        tagManagerUrl: z
          .string()
          .meta({ description: 'Auto generated link to the tag manager UI' })
          .exactOptional(),
        type: z
          .enum(['user', 'live', 'latest', 'workspace'])
          .meta({ description: 'The type of this environment.' })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description:
              'Default preview page url for the environment. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
          })
          .exactOptional(),
        workspaceId: z
          .string()
          .meta({ description: 'Represents a link to a quick preview of a workspace.' })
          .exactOptional(),
      }),
    )
    .output(EnvironmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentFolders: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListFoldersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentFolders: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        accountId: z.string().meta({ description: 'GTM Account ID.' }).exactOptional(),
        containerId: z.string().meta({ description: 'GTM Container ID.' }).exactOptional(),
        fingerprint: z
          .string()
          .meta({
            description:
              'The fingerprint of the GTM Folder as computed at storage time. This value is recomputed whenever the folder is modified.',
          })
          .exactOptional(),
        folderId: z
          .string()
          .meta({ description: 'The Folder ID uniquely identifies the GTM Folder.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Folder display name. @mutable tagmanager.accounts.containers.workspaces.folders.create @mutable tagmanager.accounts.containers.workspaces.folders.update',
          })
          .exactOptional(),
        notes: z
          .string()
          .meta({
            description:
              'User notes on how to apply this folder in the container. @mutable tagmanager.accounts.containers.workspaces.folders.create @mutable tagmanager.accounts.containers.workspaces.folders.update',
          })
          .exactOptional(),
        path: z.string().meta({ description: "GTM Folder's API relative path." }).exactOptional(),
        tagManagerUrl: z
          .string()
          .meta({ description: 'Auto generated link to the tag manager UI' })
          .exactOptional(),
        workspaceId: z.string().meta({ description: 'GTM Workspace ID.' }).exactOptional(),
      }),
    )
    .output(FolderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentGtagConfig: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListGtagConfigResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentGtagConfig: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        accountId: z.string().meta({ description: 'Google tag account ID.' }).exactOptional(),
        containerId: z.string().meta({ description: 'Google tag container ID.' }).exactOptional(),
        fingerprint: z
          .string()
          .meta({
            description:
              'The fingerprint of the Google tag config as computed at storage time. This value is recomputed whenever the config is modified.',
          })
          .exactOptional(),
        gtagConfigId: z
          .string()
          .meta({ description: 'The ID uniquely identifies the Google tag config.' })
          .exactOptional(),
        parameter: z
          .array(ParameterSchema)
          .meta({
            description:
              "The Google tag config's parameters. @mutable tagmanager.accounts.containers.workspaces.gtag_config.create @mutable tagmanager.accounts.containers.workspaces.gtag_config.update",
          })
          .exactOptional(),
        path: z
          .string()
          .meta({ description: "Google tag config's API relative path." })
          .exactOptional(),
        tagManagerUrl: z
          .string()
          .meta({ description: 'Auto generated link to the tag manager UI' })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'Google tag config type. @required tagmanager.accounts.containers.workspaces.gtag_config.create @required tagmanager.accounts.containers.workspaces.gtag_config.update @mutable tagmanager.accounts.containers.workspaces.gtag_config.create @mutable tagmanager.accounts.containers.workspaces.gtag_config.update',
          })
          .exactOptional(),
        workspaceId: z
          .string()
          .meta({
            description:
              'Google tag workspace ID. Only used by GTM containers. Set to 0 otherwise.',
          })
          .exactOptional(),
      }),
    )
    .output(GtagConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentTags: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListTagsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentTags: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        accountId: z.string().meta({ description: 'GTM Account ID.' }).exactOptional(),
        blockingRuleId: z
          .array(z.string())
          .meta({
            description:
              'Blocking rule IDs. If any of the listed rules evaluate to true, the tag will not fire. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
          })
          .exactOptional(),
        blockingTriggerId: z
          .array(z.string())
          .meta({
            description:
              'Blocking trigger IDs. If any of the listed triggers evaluate to true, the tag will not fire. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
          })
          .exactOptional(),
        consentSettings: TagConsentSettingSchema.meta({
          description:
            'Consent settings of a tag. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
        }).exactOptional(),
        containerId: z.string().meta({ description: 'GTM Container ID.' }).exactOptional(),
        fingerprint: z
          .string()
          .meta({
            description:
              'The fingerprint of the GTM Tag as computed at storage time. This value is recomputed whenever the tag is modified.',
          })
          .exactOptional(),
        firingRuleId: z
          .array(z.string())
          .meta({
            description:
              'Firing rule IDs. A tag will fire when any of the listed rules are true and all of its blockingRuleIds (if any specified) are false. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
          })
          .exactOptional(),
        firingTriggerId: z
          .array(z.string())
          .meta({
            description:
              'Firing trigger IDs. A tag will fire when any of the listed triggers are true and all of its blockingTriggerIds (if any specified) are false. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
          })
          .exactOptional(),
        liveOnly: z
          .boolean()
          .meta({
            description:
              'If set to true, this tag will only fire in the live environment (e.g. not in preview or debug mode). @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
          })
          .exactOptional(),
        monitoringMetadata: ParameterSchema.meta({
          description:
            'A map of key-value pairs of tag metadata to be included in the event data for tag monitoring. Notes: - This parameter must be type MAP. - Each parameter in the map are type TEMPLATE, however cannot contain variable references. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
        }).exactOptional(),
        monitoringMetadataTagNameKey: z
          .string()
          .meta({
            description:
              'If non-empty, then the tag display name will be included in the monitoring metadata map using the key specified. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Tag display name. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
          })
          .exactOptional(),
        notes: z
          .string()
          .meta({
            description:
              'User notes on how to apply this tag in the container. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
          })
          .exactOptional(),
        parameter: z
          .array(ParameterSchema)
          .meta({
            description:
              "The tag's parameters. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update",
          })
          .exactOptional(),
        parentFolderId: z.string().meta({ description: 'Parent folder id.' }).exactOptional(),
        path: z.string().meta({ description: "GTM Tag's API relative path." }).exactOptional(),
        paused: z
          .boolean()
          .meta({
            description:
              'Indicates whether the tag is paused, which prevents the tag from firing. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
          })
          .exactOptional(),
        priority: ParameterSchema.meta({
          description:
            "User defined numeric priority of the tag. Tags are fired asynchronously in order of priority. Tags with higher numeric value fire first. A tag's priority can be a positive or negative value. The default value is 0. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update",
        }).exactOptional(),
        scheduleEndMs: z
          .string()
          .meta({
            description:
              'The end timestamp in milliseconds to schedule a tag. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
          })
          .exactOptional(),
        scheduleStartMs: z
          .string()
          .meta({
            description:
              'The start timestamp in milliseconds to schedule a tag. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
          })
          .exactOptional(),
        setupTag: z
          .array(SetupTagSchema)
          .meta({ description: 'The list of setup tags. Currently we only allow one.' })
          .exactOptional(),
        tagFiringOption: z
          .enum(['tagFiringOptionUnspecified', 'unlimited', 'oncePerEvent', 'oncePerLoad'])
          .meta({ description: 'Option to fire this tag.' })
          .exactOptional(),
        tagId: z
          .string()
          .meta({ description: 'The Tag ID uniquely identifies the GTM Tag.' })
          .exactOptional(),
        tagManagerUrl: z
          .string()
          .meta({ description: 'Auto generated link to the tag manager UI' })
          .exactOptional(),
        teardownTag: z
          .array(TeardownTagSchema)
          .meta({ description: 'The list of teardown tags. Currently we only allow one.' })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'GTM Tag Type. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
          })
          .exactOptional(),
        workspaceId: z.string().meta({ description: 'GTM Workspace ID.' }).exactOptional(),
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentTemplates: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListTemplatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentTemplates: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        accountId: z.string().meta({ description: 'GTM Account ID.' }).exactOptional(),
        containerId: z.string().meta({ description: 'GTM Container ID.' }).exactOptional(),
        fingerprint: z
          .string()
          .meta({
            description:
              'The fingerprint of the GTM Custom Template as computed at storage time. This value is recomputed whenever the template is modified.',
          })
          .exactOptional(),
        galleryReference: GalleryReferenceSchema.meta({
          description: 'A reference to the Community Template Gallery entry.',
        }).exactOptional(),
        name: z.string().meta({ description: 'Custom Template display name.' }).exactOptional(),
        path: z
          .string()
          .meta({ description: "GTM Custom Template's API relative path." })
          .exactOptional(),
        tagManagerUrl: z
          .string()
          .meta({ description: 'Auto generated link to the tag manager UI' })
          .exactOptional(),
        templateData: z
          .string()
          .meta({ description: 'The custom template in text format.' })
          .exactOptional(),
        templateId: z
          .string()
          .meta({
            description: 'The Custom Template ID uniquely identifies the GTM custom template.',
          })
          .exactOptional(),
        workspaceId: z.string().meta({ description: 'GTM Workspace ID.' }).exactOptional(),
      }),
    )
    .output(CustomTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentTriggers: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListTriggersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentTriggers: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        accountId: z.string().meta({ description: 'GTM Account ID.' }).exactOptional(),
        autoEventFilter: z
          .array(ConditionSchema)
          .meta({
            description:
              'Used in the case of auto event tracking. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
          })
          .exactOptional(),
        checkValidation: ParameterSchema.meta({
          description:
            'Whether or not we should only fire tags if the form submit or link click event is not cancelled by some other event handler (e.g. because of validation). Only valid for Form Submission and Link Click triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
        }).exactOptional(),
        containerId: z.string().meta({ description: 'GTM Container ID.' }).exactOptional(),
        continuousTimeMinMilliseconds: ParameterSchema.meta({
          description:
            'A visibility trigger minimum continuous visible time (in milliseconds). Only valid for AMP Visibility trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
        }).exactOptional(),
        customEventFilter: z
          .array(ConditionSchema)
          .meta({
            description:
              'Used in the case of custom event, which is fired iff all Conditions are true. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
          })
          .exactOptional(),
        eventName: ParameterSchema.meta({
          description:
            'Name of the GTM event that is fired. Only valid for Timer triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
        }).exactOptional(),
        filter: z
          .array(ConditionSchema)
          .meta({
            description:
              'The trigger will only fire iff all Conditions are true. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
          })
          .exactOptional(),
        fingerprint: z
          .string()
          .meta({
            description:
              'The fingerprint of the GTM Trigger as computed at storage time. This value is recomputed whenever the trigger is modified.',
          })
          .exactOptional(),
        horizontalScrollPercentageList: ParameterSchema.meta({
          description:
            'List of integer percentage values for scroll triggers. The trigger will fire when each percentage is reached when the view is scrolled horizontally. Only valid for AMP scroll triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
        }).exactOptional(),
        interval: ParameterSchema.meta({
          description:
            'Time between triggering recurring Timer Events (in milliseconds). Only valid for Timer triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
        }).exactOptional(),
        intervalSeconds: ParameterSchema.meta({
          description:
            'Time between Timer Events to fire (in seconds). Only valid for AMP Timer trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
        }).exactOptional(),
        limit: ParameterSchema.meta({
          description:
            'Limit of the number of GTM events this Timer Trigger will fire. If no limit is set, we will continue to fire GTM events until the user leaves the page. Only valid for Timer triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
        }).exactOptional(),
        maxTimerLengthSeconds: ParameterSchema.meta({
          description:
            'Max time to fire Timer Events (in seconds). Only valid for AMP Timer trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
        }).exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Trigger display name. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
          })
          .exactOptional(),
        notes: z
          .string()
          .meta({
            description:
              'User notes on how to apply this trigger in the container. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
          })
          .exactOptional(),
        parameter: z
          .array(ParameterSchema)
          .meta({
            description:
              'Additional parameters. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
          })
          .exactOptional(),
        parentFolderId: z.string().meta({ description: 'Parent folder id.' }).exactOptional(),
        path: z.string().meta({ description: "GTM Trigger's API relative path." }).exactOptional(),
        selector: ParameterSchema.meta({
          description:
            'A click trigger CSS selector (i.e. "a", "button" etc.). Only valid for AMP Click trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
        }).exactOptional(),
        tagManagerUrl: z
          .string()
          .meta({ description: 'Auto generated link to the tag manager UI' })
          .exactOptional(),
        totalTimeMinMilliseconds: ParameterSchema.meta({
          description:
            'A visibility trigger minimum total visible time (in milliseconds). Only valid for AMP Visibility trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
        }).exactOptional(),
        triggerId: z
          .string()
          .meta({ description: 'The Trigger ID uniquely identifies the GTM Trigger.' })
          .exactOptional(),
        type: z
          .enum([
            'eventTypeUnspecified',
            'pageview',
            'domReady',
            'windowLoaded',
            'customEvent',
            'triggerGroup',
            'init',
            'consentInit',
            'serverPageview',
            'always',
            'firebaseAppException',
            'firebaseAppUpdate',
            'firebaseCampaign',
            'firebaseFirstOpen',
            'firebaseInAppPurchase',
            'firebaseNotificationDismiss',
            'firebaseNotificationForeground',
            'firebaseNotificationOpen',
            'firebaseNotificationReceive',
            'firebaseOsUpdate',
            'firebaseSessionStart',
            'firebaseUserEngagement',
            'formSubmission',
            'click',
            'linkClick',
            'jsError',
            'historyChange',
            'timer',
            'ampClick',
            'ampTimer',
            'ampScroll',
            'ampVisibility',
            'youTubeVideo',
            'scrollDepth',
            'elementVisibility',
          ])
          .meta({
            description:
              'Defines the data layer event that causes this trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
          })
          .exactOptional(),
        uniqueTriggerId: ParameterSchema.meta({
          description:
            "Globally unique id of the trigger that auto-generates this (a Form Submit, Link Click or Timer listener) if any. Used to make incompatible auto-events work together with trigger filtering based on trigger ids. This value is populated during output generation since the tags implied by triggers don't exist until then. Only valid for Form Submit, Link Click and Timer triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update",
        }).exactOptional(),
        verticalScrollPercentageList: ParameterSchema.meta({
          description:
            'List of integer percentage values for scroll triggers. The trigger will fire when each percentage is reached when the view is scrolled vertically. Only valid for AMP scroll triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
        }).exactOptional(),
        visibilitySelector: ParameterSchema.meta({
          description:
            'A visibility trigger CSS selector (i.e. "#id"). Only valid for AMP Visibility trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
        }).exactOptional(),
        visiblePercentageMax: ParameterSchema.meta({
          description:
            'A visibility trigger maximum percent visibility. Only valid for AMP Visibility trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
        }).exactOptional(),
        visiblePercentageMin: ParameterSchema.meta({
          description:
            'A visibility trigger minimum percent visibility. Only valid for AMP Visibility trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
        }).exactOptional(),
        waitForTags: ParameterSchema.meta({
          description:
            'Whether or not we should delay the form submissions or link opening until all of the tags have fired (by preventing the default action and later simulating the default action). Only valid for Form Submission and Link Click triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
        }).exactOptional(),
        waitForTagsTimeout: ParameterSchema.meta({
          description:
            "How long to wait (in milliseconds) for tags to fire when 'waits_for_tags' above evaluates to true. Only valid for Form Submission and Link Click triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update",
        }).exactOptional(),
        workspaceId: z.string().meta({ description: 'GTM Workspace ID.' }).exactOptional(),
      }),
    )
    .output(TriggerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentUserPermissions: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListUserPermissionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentUserPermissions: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        accountAccess: AccountAccessSchema.meta({
          description:
            'GTM Account access permissions. @mutable tagmanager.accounts.permissions.create @mutable tagmanager.accounts.permissions.update',
        }).exactOptional(),
        accountId: z
          .string()
          .meta({ description: 'The Account ID uniquely identifies the GTM Account.' })
          .exactOptional(),
        containerAccess: z
          .array(ContainerAccessSchema)
          .meta({
            description:
              'GTM Container access permissions. @mutable tagmanager.accounts.permissions.create @mutable tagmanager.accounts.permissions.update',
          })
          .exactOptional(),
        emailAddress: z
          .string()
          .meta({
            description: "User's email address. @mutable tagmanager.accounts.permissions.create",
          })
          .exactOptional(),
        path: z
          .string()
          .meta({ description: "GTM UserPermission's API relative path." })
          .exactOptional(),
      }),
    )
    .output(UserPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentVariables: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListVariablesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentVariables: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        accountId: z.string().meta({ description: 'GTM Account ID.' }).exactOptional(),
        containerId: z.string().meta({ description: 'GTM Container ID.' }).exactOptional(),
        disablingTriggerId: z
          .array(z.string())
          .meta({
            description:
              'For mobile containers only: A list of trigger IDs for disabling conditional variables; the variable is enabled if one of the enabling trigger is true while all the disabling trigger are false. Treated as an unordered set. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
          })
          .exactOptional(),
        enablingTriggerId: z
          .array(z.string())
          .meta({
            description:
              'For mobile containers only: A list of trigger IDs for enabling conditional variables; the variable is enabled if one of the enabling triggers is true while all the disabling triggers are false. Treated as an unordered set. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
          })
          .exactOptional(),
        fingerprint: z
          .string()
          .meta({
            description:
              'The fingerprint of the GTM Variable as computed at storage time. This value is recomputed whenever the variable is modified.',
          })
          .exactOptional(),
        formatValue: VariableFormatValueSchema.meta({
          description: 'Option to convert a variable value to other value.',
        }).exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Variable display name. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
          })
          .exactOptional(),
        notes: z
          .string()
          .meta({
            description:
              'User notes on how to apply this variable in the container. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
          })
          .exactOptional(),
        parameter: z
          .array(ParameterSchema)
          .meta({
            description:
              "The variable's parameters. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update",
          })
          .exactOptional(),
        parentFolderId: z.string().meta({ description: 'Parent folder id.' }).exactOptional(),
        path: z.string().meta({ description: "GTM Variable's API relative path." }).exactOptional(),
        scheduleEndMs: z
          .string()
          .meta({
            description:
              'The end timestamp in milliseconds to schedule a variable. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
          })
          .exactOptional(),
        scheduleStartMs: z
          .string()
          .meta({
            description:
              'The start timestamp in milliseconds to schedule a variable. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
          })
          .exactOptional(),
        tagManagerUrl: z
          .string()
          .meta({ description: 'Auto generated link to the tag manager UI' })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'GTM Variable Type. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
          })
          .exactOptional(),
        variableId: z
          .string()
          .meta({ description: 'The Variable ID uniquely identifies the GTM Variable.' })
          .exactOptional(),
        workspaceId: z.string().meta({ description: 'GTM Workspace ID.' }).exactOptional(),
      }),
    )
    .output(VariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentVersionHeaders: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        includeDeleted: z.boolean().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListContainerVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentVersionHeadersLatest: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
      }),
    )
    .output(ContainerVersionHeaderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentVersionsLive: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
      }),
    )
    .output(ContainerVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentWorkspaces: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListWorkspacesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentWorkspaces: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        accountId: z.string().meta({ description: 'GTM Account ID.' }).exactOptional(),
        containerId: z.string().meta({ description: 'GTM Container ID.' }).exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'Workspace description. @mutable tagmanager.accounts.containers.workspaces.create @mutable tagmanager.accounts.containers.workspaces.update',
          })
          .exactOptional(),
        fingerprint: z
          .string()
          .meta({
            description:
              'The fingerprint of the GTM Workspace as computed at storage time. This value is recomputed whenever the workspace is modified.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Workspace display name. @mutable tagmanager.accounts.containers.workspaces.create @mutable tagmanager.accounts.containers.workspaces.update',
          })
          .exactOptional(),
        path: z
          .string()
          .meta({ description: "GTM Workspace's API relative path." })
          .exactOptional(),
        tagManagerUrl: z
          .string()
          .meta({ description: 'Auto generated link to the tag manager UI' })
          .exactOptional(),
        workspaceId: z
          .string()
          .meta({ description: 'The Workspace ID uniquely identifies the GTM Workspace.' })
          .exactOptional(),
      }),
    )
    .output(WorkspaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentZones: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListZonesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentZones: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        accountId: z.string().meta({ description: 'GTM Account ID.' }).exactOptional(),
        boundary: ZoneBoundarySchema.meta({ description: "This Zone's boundary." }).exactOptional(),
        childContainer: z
          .array(ZoneChildContainerSchema)
          .meta({ description: 'Containers that are children of this Zone.' })
          .exactOptional(),
        containerId: z.string().meta({ description: 'GTM Container ID.' }).exactOptional(),
        fingerprint: z
          .string()
          .meta({
            description:
              'The fingerprint of the GTM Zone as computed at storage time. This value is recomputed whenever the zone is modified.',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'Zone display name.' }).exactOptional(),
        notes: z
          .string()
          .meta({ description: 'User notes on how to apply this zone in the container.' })
          .exactOptional(),
        path: z.string().meta({ description: "GTM Zone's API relative path." }).exactOptional(),
        tagManagerUrl: z
          .string()
          .meta({ description: 'Auto generated link to the tag manager UI' })
          .exactOptional(),
        typeRestriction: ZoneTypeRestrictionSchema.meta({
          description: "This Zone's type restrictions.",
        }).exactOptional(),
        workspaceId: z.string().meta({ description: 'GTM Workspace ID.' }).exactOptional(),
        zoneId: z
          .string()
          .meta({ description: 'The Zone ID uniquely identifies the GTM Zone.' })
          .exactOptional(),
      }),
    )
    .output(ZoneSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2Path: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        path: z.string(),
        containerVersionId: z.string().exactOptional(),
      }),
    )
    .output(UserPermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTagmanagerV2Path: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        path: z.string(),
        fingerprint: z.string().exactOptional(),
        accountAccess: AccountAccessSchema.meta({
          description:
            'GTM Account access permissions. @mutable tagmanager.accounts.permissions.create @mutable tagmanager.accounts.permissions.update',
        }).exactOptional(),
        accountId: z
          .string()
          .meta({ description: 'The Account ID uniquely identifies the GTM Account.' })
          .exactOptional(),
        containerAccess: z
          .array(ContainerAccessSchema)
          .meta({
            description:
              'GTM Container access permissions. @mutable tagmanager.accounts.permissions.create @mutable tagmanager.accounts.permissions.update',
          })
          .exactOptional(),
        emailAddress: z
          .string()
          .meta({
            description: "User's email address. @mutable tagmanager.accounts.permissions.create",
          })
          .exactOptional(),
      }),
    )
    .output(UserPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagmanagerV2Path: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        path: z.string(),
        type: z
          .array(
            z.enum([
              'builtInVariableTypeUnspecified',
              'pageUrl',
              'pageHostname',
              'pagePath',
              'referrer',
              'event',
              'clickElement',
              'clickClasses',
              'clickId',
              'clickTarget',
              'clickUrl',
              'clickText',
              'firstPartyServingUrl',
              'formElement',
              'formClasses',
              'formId',
              'formTarget',
              'formUrl',
              'formText',
              'errorMessage',
              'errorUrl',
              'errorLine',
              'newHistoryUrl',
              'oldHistoryUrl',
              'newHistoryFragment',
              'oldHistoryFragment',
              'newHistoryState',
              'oldHistoryState',
              'historySource',
              'containerVersion',
              'debugMode',
              'randomNumber',
              'containerId',
              'appId',
              'appName',
              'appVersionCode',
              'appVersionName',
              'language',
              'osVersion',
              'platform',
              'sdkVersion',
              'deviceName',
              'resolution',
              'advertiserId',
              'advertisingTrackingEnabled',
              'htmlId',
              'environmentName',
              'ampBrowserLanguage',
              'ampCanonicalPath',
              'ampCanonicalUrl',
              'ampCanonicalHost',
              'ampReferrer',
              'ampTitle',
              'ampClientId',
              'ampClientTimezone',
              'ampClientTimestamp',
              'ampClientScreenWidth',
              'ampClientScreenHeight',
              'ampClientScrollX',
              'ampClientScrollY',
              'ampClientMaxScrollX',
              'ampClientMaxScrollY',
              'ampTotalEngagedTime',
              'ampPageViewId',
              'ampPageLoadTime',
              'ampPageDownloadTime',
              'ampGtmEvent',
              'eventName',
              'firebaseEventParameterCampaign',
              'firebaseEventParameterCampaignAclid',
              'firebaseEventParameterCampaignAnid',
              'firebaseEventParameterCampaignClickTimestamp',
              'firebaseEventParameterCampaignContent',
              'firebaseEventParameterCampaignCp1',
              'firebaseEventParameterCampaignGclid',
              'firebaseEventParameterCampaignSource',
              'firebaseEventParameterCampaignTerm',
              'firebaseEventParameterCurrency',
              'firebaseEventParameterDynamicLinkAcceptTime',
              'firebaseEventParameterDynamicLinkLinkid',
              'firebaseEventParameterNotificationMessageDeviceTime',
              'firebaseEventParameterNotificationMessageId',
              'firebaseEventParameterNotificationMessageName',
              'firebaseEventParameterNotificationMessageTime',
              'firebaseEventParameterNotificationTopic',
              'firebaseEventParameterPreviousAppVersion',
              'firebaseEventParameterPreviousOsVersion',
              'firebaseEventParameterPrice',
              'firebaseEventParameterProductId',
              'firebaseEventParameterQuantity',
              'firebaseEventParameterValue',
              'videoProvider',
              'videoUrl',
              'videoTitle',
              'videoDuration',
              'videoPercent',
              'videoVisible',
              'videoStatus',
              'videoCurrentTime',
              'scrollDepthThreshold',
              'scrollDepthUnits',
              'scrollDepthDirection',
              'elementVisibilityRatio',
              'elementVisibilityTime',
              'elementVisibilityFirstTime',
              'elementVisibilityRecentTime',
              'requestPath',
              'requestMethod',
              'clientName',
              'queryString',
              'serverPageLocationUrl',
              'serverPageLocationPath',
              'serverPageLocationHostname',
              'visitorRegion',
            ]),
          )
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathBuiltInVariablesRevert: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        path: z.string(),
        type: z
          .enum([
            'builtInVariableTypeUnspecified',
            'pageUrl',
            'pageHostname',
            'pagePath',
            'referrer',
            'event',
            'clickElement',
            'clickClasses',
            'clickId',
            'clickTarget',
            'clickUrl',
            'clickText',
            'firstPartyServingUrl',
            'formElement',
            'formClasses',
            'formId',
            'formTarget',
            'formUrl',
            'formText',
            'errorMessage',
            'errorUrl',
            'errorLine',
            'newHistoryUrl',
            'oldHistoryUrl',
            'newHistoryFragment',
            'oldHistoryFragment',
            'newHistoryState',
            'oldHistoryState',
            'historySource',
            'containerVersion',
            'debugMode',
            'randomNumber',
            'containerId',
            'appId',
            'appName',
            'appVersionCode',
            'appVersionName',
            'language',
            'osVersion',
            'platform',
            'sdkVersion',
            'deviceName',
            'resolution',
            'advertiserId',
            'advertisingTrackingEnabled',
            'htmlId',
            'environmentName',
            'ampBrowserLanguage',
            'ampCanonicalPath',
            'ampCanonicalUrl',
            'ampCanonicalHost',
            'ampReferrer',
            'ampTitle',
            'ampClientId',
            'ampClientTimezone',
            'ampClientTimestamp',
            'ampClientScreenWidth',
            'ampClientScreenHeight',
            'ampClientScrollX',
            'ampClientScrollY',
            'ampClientMaxScrollX',
            'ampClientMaxScrollY',
            'ampTotalEngagedTime',
            'ampPageViewId',
            'ampPageLoadTime',
            'ampPageDownloadTime',
            'ampGtmEvent',
            'eventName',
            'firebaseEventParameterCampaign',
            'firebaseEventParameterCampaignAclid',
            'firebaseEventParameterCampaignAnid',
            'firebaseEventParameterCampaignClickTimestamp',
            'firebaseEventParameterCampaignContent',
            'firebaseEventParameterCampaignCp1',
            'firebaseEventParameterCampaignGclid',
            'firebaseEventParameterCampaignSource',
            'firebaseEventParameterCampaignTerm',
            'firebaseEventParameterCurrency',
            'firebaseEventParameterDynamicLinkAcceptTime',
            'firebaseEventParameterDynamicLinkLinkid',
            'firebaseEventParameterNotificationMessageDeviceTime',
            'firebaseEventParameterNotificationMessageId',
            'firebaseEventParameterNotificationMessageName',
            'firebaseEventParameterNotificationMessageTime',
            'firebaseEventParameterNotificationTopic',
            'firebaseEventParameterPreviousAppVersion',
            'firebaseEventParameterPreviousOsVersion',
            'firebaseEventParameterPrice',
            'firebaseEventParameterProductId',
            'firebaseEventParameterQuantity',
            'firebaseEventParameterValue',
            'videoProvider',
            'videoUrl',
            'videoTitle',
            'videoDuration',
            'videoPercent',
            'videoVisible',
            'videoStatus',
            'videoCurrentTime',
            'scrollDepthThreshold',
            'scrollDepthUnits',
            'scrollDepthDirection',
            'elementVisibilityRatio',
            'elementVisibilityTime',
            'elementVisibilityFirstTime',
            'elementVisibilityRecentTime',
            'requestPath',
            'requestMethod',
            'clientName',
            'queryString',
            'serverPageLocationUrl',
            'serverPageLocationPath',
            'serverPageLocationHostname',
            'visitorRegion',
          ])
          .exactOptional(),
      }),
    )
    .output(RevertBuiltInVariableResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2PathStatus: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        path: z.string(),
      }),
    )
    .output(GetWorkspaceStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathCombine: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        path: z.string(),
        allowUserPermissionFeatureUpdate: z.boolean().exactOptional(),
        containerId: z.string().exactOptional(),
        settingSource: z.enum(['settingSourceUnspecified', 'current', 'other']).exactOptional(),
      }),
    )
    .output(ContainerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathCreateVersion: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        path: z.string(),
        name: z
          .string()
          .meta({ description: 'The name of the container version to be created.' })
          .exactOptional(),
        notes: z
          .string()
          .meta({ description: 'The notes of the container version to be created.' })
          .exactOptional(),
      }),
    )
    .output(CreateContainerVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathEntities: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        path: z.string(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(FolderEntitiesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathMoveEntitiesToFolder: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        path: z.string(),
        tagId: z.array(z.string()).exactOptional(),
        triggerId: z.array(z.string()).exactOptional(),
        variableId: z.array(z.string()).exactOptional(),
        accountId: z.string().meta({ description: 'GTM Account ID.' }).exactOptional(),
        containerId: z.string().meta({ description: 'GTM Container ID.' }).exactOptional(),
        fingerprint: z
          .string()
          .meta({
            description:
              'The fingerprint of the GTM Folder as computed at storage time. This value is recomputed whenever the folder is modified.',
          })
          .exactOptional(),
        folderId: z
          .string()
          .meta({ description: 'The Folder ID uniquely identifies the GTM Folder.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Folder display name. @mutable tagmanager.accounts.containers.workspaces.folders.create @mutable tagmanager.accounts.containers.workspaces.folders.update',
          })
          .exactOptional(),
        notes: z
          .string()
          .meta({
            description:
              'User notes on how to apply this folder in the container. @mutable tagmanager.accounts.containers.workspaces.folders.create @mutable tagmanager.accounts.containers.workspaces.folders.update',
          })
          .exactOptional(),
        tagManagerUrl: z
          .string()
          .meta({ description: 'Auto generated link to the tag manager UI' })
          .exactOptional(),
        workspaceId: z.string().meta({ description: 'GTM Workspace ID.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathMoveTagId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        path: z.string(),
        allowUserPermissionFeatureUpdate: z.boolean().exactOptional(),
        copySettings: z.boolean().exactOptional(),
        copyTermsOfService: z.boolean().exactOptional(),
        copyUsers: z.boolean().exactOptional(),
        tagId: z.string().exactOptional(),
        tagName: z.string().exactOptional(),
      }),
    )
    .output(ContainerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathPublish: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        path: z.string(),
        fingerprint: z.string().exactOptional(),
      }),
    )
    .output(PublishContainerVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathQuickPreview: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        path: z.string(),
      }),
    )
    .output(QuickPreviewResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathReauthorize: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        path: z.string(),
        accountId: z.string().meta({ description: 'GTM Account ID.' }).exactOptional(),
        authorizationCode: z
          .string()
          .meta({ description: 'The environment authorization code.' })
          .exactOptional(),
        authorizationTimestamp: z
          .string()
          .meta({ description: 'The last update time-stamp for the authorization code.' })
          .exactOptional(),
        containerId: z.string().meta({ description: 'GTM Container ID.' }).exactOptional(),
        containerVersionId: z
          .string()
          .meta({ description: 'Represents a link to a container version.' })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'The environment description. Can be set or changed only on USER type environments. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
          })
          .exactOptional(),
        enableDebug: z
          .boolean()
          .meta({
            description:
              'Whether or not to enable debug by default for the environment. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
          })
          .exactOptional(),
        environmentId: z
          .string()
          .meta({ description: 'GTM Environment ID uniquely identifies the GTM Environment.' })
          .exactOptional(),
        fingerprint: z
          .string()
          .meta({
            description:
              'The fingerprint of the GTM environment as computed at storage time. This value is recomputed whenever the environment is modified.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The environment display name. Can be set or changed only on USER type environments. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
          })
          .exactOptional(),
        tagManagerUrl: z
          .string()
          .meta({ description: 'Auto generated link to the tag manager UI' })
          .exactOptional(),
        type: z
          .enum(['user', 'live', 'latest', 'workspace'])
          .meta({ description: 'The type of this environment.' })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description:
              'Default preview page url for the environment. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
          })
          .exactOptional(),
        workspaceId: z
          .string()
          .meta({ description: 'Represents a link to a quick preview of a workspace.' })
          .exactOptional(),
      }),
    )
    .output(EnvironmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathResolveConflict: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        path: z.string(),
        fingerprint: z.string().exactOptional(),
        changeStatus: z
          .enum(['changeStatusUnspecified', 'none', 'added', 'deleted', 'updated'])
          .meta({ description: 'Represents how the entity has been changed in the workspace.' })
          .exactOptional(),
        client: ClientSchema.meta({
          description: 'The client being represented by the entity.',
        }).exactOptional(),
        folder: FolderSchema.meta({
          description: 'The folder being represented by the entity.',
        }).exactOptional(),
        tag: TagSchema.meta({
          description: 'The tag being represented by the entity.',
        }).exactOptional(),
        trigger: TriggerSchema.meta({
          description: 'The trigger being represented by the entity.',
        }).exactOptional(),
        variable: VariableSchema.meta({
          description: 'The variable being represented by the entity.',
        }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathRevert: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        path: z.string(),
        fingerprint: z.string().exactOptional(),
      }),
    )
    .output(RevertZoneResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathSetLatest: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        path: z.string(),
      }),
    )
    .output(ContainerVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2PathSnippet: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        path: z.string(),
      }),
    )
    .output(GetContainerSnippetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathSync: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        path: z.string(),
      }),
    )
    .output(SyncWorkspaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathUndelete: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        path: z.string(),
      }),
    )
    .output(ContainerVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
