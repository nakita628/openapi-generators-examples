import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          includeGoogleTags: v.boolean(),
          pageToken: v.string(),
        }),
      ),
    )
    .output(ListAccountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2AccountsContainersLookup: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          destinationId: v.string(),
        }),
      ),
    )
    .output(ContainerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentBuiltInVariables: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListEnabledBuiltInVariablesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentBuiltInVariables: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        type: v.optional(
          v.array(
            v.picklist([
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
          ),
        ),
      }),
    )
    .output(CreateBuiltInVariableResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentClients: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListClientsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentClients: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        accountId: v.optional(v.pipe(v.string(), v.description('GTM Account ID.'))),
        clientId: v.optional(
          v.pipe(v.string(), v.description('The Client ID uniquely identifies the GTM client.')),
        ),
        containerId: v.optional(v.pipe(v.string(), v.description('GTM Container ID.'))),
        fingerprint: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The fingerprint of the GTM Client as computed at storage time. This value is recomputed whenever the client is modified.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Client display name. @mutable tagmanager.accounts.containers.workspaces.clients.create @mutable tagmanager.accounts.containers.workspaces.clients.update',
            ),
          ),
        ),
        notes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'User notes on how to apply this tag in the container. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
            ),
          ),
        ),
        parameter: v.optional(
          v.pipe(
            v.array(ParameterSchema),
            v.description(
              "The client's parameters. @mutable tagmanager.accounts.containers.workspaces.clients.create @mutable tagmanager.accounts.containers.workspaces.clients.update",
            ),
          ),
        ),
        parentFolderId: v.optional(v.pipe(v.string(), v.description('Parent folder id.'))),
        path: v.optional(v.pipe(v.string(), v.description("GTM client's API relative path."))),
        priority: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Priority determines relative firing order. @mutable tagmanager.accounts.containers.workspaces.clients.create @mutable tagmanager.accounts.containers.workspaces.clients.update',
            ),
          ),
        ),
        tagManagerUrl: v.optional(
          v.pipe(v.string(), v.description('Auto generated link to the tag manager UI')),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Client type. @mutable tagmanager.accounts.containers.workspaces.clients.create @mutable tagmanager.accounts.containers.workspaces.clients.update',
            ),
          ),
        ),
        workspaceId: v.optional(v.pipe(v.string(), v.description('GTM Workspace ID.'))),
      }),
    )
    .output(ClientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentContainers: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListContainersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentContainers: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        accountId: v.optional(v.pipe(v.string(), v.description('GTM Account ID.'))),
        containerId: v.optional(
          v.pipe(
            v.string(),
            v.description('The Container ID uniquely identifies the GTM Container.'),
          ),
        ),
        domainName: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of domain names associated with the Container. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
            ),
          ),
        ),
        features: v.optional(
          v.pipe(ContainerFeaturesSchema, v.description('Read-only Container feature set.')),
        ),
        fingerprint: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The fingerprint of the GTM Container as computed at storage time. This value is recomputed whenever the account is modified.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Container display name. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
            ),
          ),
        ),
        notes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Container Notes. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
            ),
          ),
        ),
        path: v.optional(v.pipe(v.string(), v.description("GTM Container's API relative path."))),
        publicId: v.optional(v.pipe(v.string(), v.description('Container Public ID.'))),
        tagIds: v.optional(
          v.pipe(v.array(v.string()), v.description('All Tag IDs that refer to this Container.')),
        ),
        tagManagerUrl: v.optional(
          v.pipe(v.string(), v.description('Auto generated link to the tag manager UI')),
        ),
        taggingServerUrls: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of server-side container URLs for the Container. If multiple URLs are provided, all URL paths must match. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
            ),
          ),
        ),
        usageContext: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'usageContextUnspecified',
                'web',
                'android',
                'ios',
                'androidSdk5',
                'iosSdk5',
                'amp',
                'server',
              ]),
            ),
            v.description(
              'List of Usage Contexts for the Container. Valid values include: web, android, or ios. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
            ),
          ),
        ),
      }),
    )
    .output(ContainerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentDestinations: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
      }),
    )
    .output(ListDestinationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentDestinationsLink: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        allowUserPermissionFeatureUpdate: v.optional(v.boolean()),
        destinationId: v.optional(v.string()),
      }),
    )
    .output(DestinationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentEnvironments: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListEnvironmentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentEnvironments: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        accountId: v.optional(v.pipe(v.string(), v.description('GTM Account ID.'))),
        authorizationCode: v.optional(
          v.pipe(v.string(), v.description('The environment authorization code.')),
        ),
        authorizationTimestamp: v.optional(
          v.pipe(
            v.string(),
            v.description('The last update time-stamp for the authorization code.'),
          ),
        ),
        containerId: v.optional(v.pipe(v.string(), v.description('GTM Container ID.'))),
        containerVersionId: v.optional(
          v.pipe(v.string(), v.description('Represents a link to a container version.')),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The environment description. Can be set or changed only on USER type environments. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
            ),
          ),
        ),
        enableDebug: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether or not to enable debug by default for the environment. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
            ),
          ),
        ),
        environmentId: v.optional(
          v.pipe(
            v.string(),
            v.description('GTM Environment ID uniquely identifies the GTM Environment.'),
          ),
        ),
        fingerprint: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The fingerprint of the GTM environment as computed at storage time. This value is recomputed whenever the environment is modified.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The environment display name. Can be set or changed only on USER type environments. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
            ),
          ),
        ),
        path: v.optional(v.pipe(v.string(), v.description("GTM Environment's API relative path."))),
        tagManagerUrl: v.optional(
          v.pipe(v.string(), v.description('Auto generated link to the tag manager UI')),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['user', 'live', 'latest', 'workspace']),
            v.description('The type of this environment.'),
          ),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Default preview page url for the environment. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
            ),
          ),
        ),
        workspaceId: v.optional(
          v.pipe(v.string(), v.description('Represents a link to a quick preview of a workspace.')),
        ),
      }),
    )
    .output(EnvironmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentFolders: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListFoldersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentFolders: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        accountId: v.optional(v.pipe(v.string(), v.description('GTM Account ID.'))),
        containerId: v.optional(v.pipe(v.string(), v.description('GTM Container ID.'))),
        fingerprint: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The fingerprint of the GTM Folder as computed at storage time. This value is recomputed whenever the folder is modified.',
            ),
          ),
        ),
        folderId: v.optional(
          v.pipe(v.string(), v.description('The Folder ID uniquely identifies the GTM Folder.')),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Folder display name. @mutable tagmanager.accounts.containers.workspaces.folders.create @mutable tagmanager.accounts.containers.workspaces.folders.update',
            ),
          ),
        ),
        notes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'User notes on how to apply this folder in the container. @mutable tagmanager.accounts.containers.workspaces.folders.create @mutable tagmanager.accounts.containers.workspaces.folders.update',
            ),
          ),
        ),
        path: v.optional(v.pipe(v.string(), v.description("GTM Folder's API relative path."))),
        tagManagerUrl: v.optional(
          v.pipe(v.string(), v.description('Auto generated link to the tag manager UI')),
        ),
        workspaceId: v.optional(v.pipe(v.string(), v.description('GTM Workspace ID.'))),
      }),
    )
    .output(FolderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentGtagConfig: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListGtagConfigResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentGtagConfig: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        accountId: v.optional(v.pipe(v.string(), v.description('Google tag account ID.'))),
        containerId: v.optional(v.pipe(v.string(), v.description('Google tag container ID.'))),
        fingerprint: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The fingerprint of the Google tag config as computed at storage time. This value is recomputed whenever the config is modified.',
            ),
          ),
        ),
        gtagConfigId: v.optional(
          v.pipe(v.string(), v.description('The ID uniquely identifies the Google tag config.')),
        ),
        parameter: v.optional(
          v.pipe(
            v.array(ParameterSchema),
            v.description(
              "The Google tag config's parameters. @mutable tagmanager.accounts.containers.workspaces.gtag_config.create @mutable tagmanager.accounts.containers.workspaces.gtag_config.update",
            ),
          ),
        ),
        path: v.optional(
          v.pipe(v.string(), v.description("Google tag config's API relative path.")),
        ),
        tagManagerUrl: v.optional(
          v.pipe(v.string(), v.description('Auto generated link to the tag manager UI')),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Google tag config type. @required tagmanager.accounts.containers.workspaces.gtag_config.create @required tagmanager.accounts.containers.workspaces.gtag_config.update @mutable tagmanager.accounts.containers.workspaces.gtag_config.create @mutable tagmanager.accounts.containers.workspaces.gtag_config.update',
            ),
          ),
        ),
        workspaceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Google tag workspace ID. Only used by GTM containers. Set to 0 otherwise.',
            ),
          ),
        ),
      }),
    )
    .output(GtagConfigSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentTags: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListTagsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentTags: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        accountId: v.optional(v.pipe(v.string(), v.description('GTM Account ID.'))),
        blockingRuleId: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Blocking rule IDs. If any of the listed rules evaluate to true, the tag will not fire. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
            ),
          ),
        ),
        blockingTriggerId: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Blocking trigger IDs. If any of the listed triggers evaluate to true, the tag will not fire. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
            ),
          ),
        ),
        consentSettings: v.optional(
          v.pipe(
            TagConsentSettingSchema,
            v.description(
              'Consent settings of a tag. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
            ),
          ),
        ),
        containerId: v.optional(v.pipe(v.string(), v.description('GTM Container ID.'))),
        fingerprint: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The fingerprint of the GTM Tag as computed at storage time. This value is recomputed whenever the tag is modified.',
            ),
          ),
        ),
        firingRuleId: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Firing rule IDs. A tag will fire when any of the listed rules are true and all of its blockingRuleIds (if any specified) are false. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
            ),
          ),
        ),
        firingTriggerId: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Firing trigger IDs. A tag will fire when any of the listed triggers are true and all of its blockingTriggerIds (if any specified) are false. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
            ),
          ),
        ),
        liveOnly: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to true, this tag will only fire in the live environment (e.g. not in preview or debug mode). @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
            ),
          ),
        ),
        monitoringMetadata: v.optional(
          v.pipe(
            ParameterSchema,
            v.description(
              'A map of key-value pairs of tag metadata to be included in the event data for tag monitoring. Notes: - This parameter must be type MAP. - Each parameter in the map are type TEMPLATE, however cannot contain variable references. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
            ),
          ),
        ),
        monitoringMetadataTagNameKey: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If non-empty, then the tag display name will be included in the monitoring metadata map using the key specified. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Tag display name. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
            ),
          ),
        ),
        notes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'User notes on how to apply this tag in the container. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
            ),
          ),
        ),
        parameter: v.optional(
          v.pipe(
            v.array(ParameterSchema),
            v.description(
              "The tag's parameters. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update",
            ),
          ),
        ),
        parentFolderId: v.optional(v.pipe(v.string(), v.description('Parent folder id.'))),
        path: v.optional(v.pipe(v.string(), v.description("GTM Tag's API relative path."))),
        paused: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates whether the tag is paused, which prevents the tag from firing. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
            ),
          ),
        ),
        priority: v.optional(
          v.pipe(
            ParameterSchema,
            v.description(
              "User defined numeric priority of the tag. Tags are fired asynchronously in order of priority. Tags with higher numeric value fire first. A tag's priority can be a positive or negative value. The default value is 0. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update",
            ),
          ),
        ),
        scheduleEndMs: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The end timestamp in milliseconds to schedule a tag. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
            ),
          ),
        ),
        scheduleStartMs: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The start timestamp in milliseconds to schedule a tag. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
            ),
          ),
        ),
        setupTag: v.optional(
          v.pipe(
            v.array(SetupTagSchema),
            v.description('The list of setup tags. Currently we only allow one.'),
          ),
        ),
        tagFiringOption: v.optional(
          v.pipe(
            v.picklist(['tagFiringOptionUnspecified', 'unlimited', 'oncePerEvent', 'oncePerLoad']),
            v.description('Option to fire this tag.'),
          ),
        ),
        tagId: v.optional(
          v.pipe(v.string(), v.description('The Tag ID uniquely identifies the GTM Tag.')),
        ),
        tagManagerUrl: v.optional(
          v.pipe(v.string(), v.description('Auto generated link to the tag manager UI')),
        ),
        teardownTag: v.optional(
          v.pipe(
            v.array(TeardownTagSchema),
            v.description('The list of teardown tags. Currently we only allow one.'),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'GTM Tag Type. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
            ),
          ),
        ),
        workspaceId: v.optional(v.pipe(v.string(), v.description('GTM Workspace ID.'))),
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentTemplates: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListTemplatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentTemplates: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        accountId: v.optional(v.pipe(v.string(), v.description('GTM Account ID.'))),
        containerId: v.optional(v.pipe(v.string(), v.description('GTM Container ID.'))),
        fingerprint: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The fingerprint of the GTM Custom Template as computed at storage time. This value is recomputed whenever the template is modified.',
            ),
          ),
        ),
        galleryReference: v.optional(
          v.pipe(
            GalleryReferenceSchema,
            v.description('A reference to the Community Template Gallery entry.'),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Custom Template display name.'))),
        path: v.optional(
          v.pipe(v.string(), v.description("GTM Custom Template's API relative path.")),
        ),
        tagManagerUrl: v.optional(
          v.pipe(v.string(), v.description('Auto generated link to the tag manager UI')),
        ),
        templateData: v.optional(
          v.pipe(v.string(), v.description('The custom template in text format.')),
        ),
        templateId: v.optional(
          v.pipe(
            v.string(),
            v.description('The Custom Template ID uniquely identifies the GTM custom template.'),
          ),
        ),
        workspaceId: v.optional(v.pipe(v.string(), v.description('GTM Workspace ID.'))),
      }),
    )
    .output(CustomTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentTriggers: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListTriggersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentTriggers: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        accountId: v.optional(v.pipe(v.string(), v.description('GTM Account ID.'))),
        autoEventFilter: v.optional(
          v.pipe(
            v.array(ConditionSchema),
            v.description(
              'Used in the case of auto event tracking. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
            ),
          ),
        ),
        checkValidation: v.optional(
          v.pipe(
            ParameterSchema,
            v.description(
              'Whether or not we should only fire tags if the form submit or link click event is not cancelled by some other event handler (e.g. because of validation). Only valid for Form Submission and Link Click triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
            ),
          ),
        ),
        containerId: v.optional(v.pipe(v.string(), v.description('GTM Container ID.'))),
        continuousTimeMinMilliseconds: v.optional(
          v.pipe(
            ParameterSchema,
            v.description(
              'A visibility trigger minimum continuous visible time (in milliseconds). Only valid for AMP Visibility trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
            ),
          ),
        ),
        customEventFilter: v.optional(
          v.pipe(
            v.array(ConditionSchema),
            v.description(
              'Used in the case of custom event, which is fired iff all Conditions are true. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
            ),
          ),
        ),
        eventName: v.optional(
          v.pipe(
            ParameterSchema,
            v.description(
              'Name of the GTM event that is fired. Only valid for Timer triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
            ),
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.array(ConditionSchema),
            v.description(
              'The trigger will only fire iff all Conditions are true. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
            ),
          ),
        ),
        fingerprint: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The fingerprint of the GTM Trigger as computed at storage time. This value is recomputed whenever the trigger is modified.',
            ),
          ),
        ),
        horizontalScrollPercentageList: v.optional(
          v.pipe(
            ParameterSchema,
            v.description(
              'List of integer percentage values for scroll triggers. The trigger will fire when each percentage is reached when the view is scrolled horizontally. Only valid for AMP scroll triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
            ),
          ),
        ),
        interval: v.optional(
          v.pipe(
            ParameterSchema,
            v.description(
              'Time between triggering recurring Timer Events (in milliseconds). Only valid for Timer triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
            ),
          ),
        ),
        intervalSeconds: v.optional(
          v.pipe(
            ParameterSchema,
            v.description(
              'Time between Timer Events to fire (in seconds). Only valid for AMP Timer trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            ParameterSchema,
            v.description(
              'Limit of the number of GTM events this Timer Trigger will fire. If no limit is set, we will continue to fire GTM events until the user leaves the page. Only valid for Timer triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
            ),
          ),
        ),
        maxTimerLengthSeconds: v.optional(
          v.pipe(
            ParameterSchema,
            v.description(
              'Max time to fire Timer Events (in seconds). Only valid for AMP Timer trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Trigger display name. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
            ),
          ),
        ),
        notes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'User notes on how to apply this trigger in the container. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
            ),
          ),
        ),
        parameter: v.optional(
          v.pipe(
            v.array(ParameterSchema),
            v.description(
              'Additional parameters. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
            ),
          ),
        ),
        parentFolderId: v.optional(v.pipe(v.string(), v.description('Parent folder id.'))),
        path: v.optional(v.pipe(v.string(), v.description("GTM Trigger's API relative path."))),
        selector: v.optional(
          v.pipe(
            ParameterSchema,
            v.description(
              'A click trigger CSS selector (i.e. "a", "button" etc.). Only valid for AMP Click trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
            ),
          ),
        ),
        tagManagerUrl: v.optional(
          v.pipe(v.string(), v.description('Auto generated link to the tag manager UI')),
        ),
        totalTimeMinMilliseconds: v.optional(
          v.pipe(
            ParameterSchema,
            v.description(
              'A visibility trigger minimum total visible time (in milliseconds). Only valid for AMP Visibility trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
            ),
          ),
        ),
        triggerId: v.optional(
          v.pipe(v.string(), v.description('The Trigger ID uniquely identifies the GTM Trigger.')),
        ),
        type: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description(
              'Defines the data layer event that causes this trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
            ),
          ),
        ),
        uniqueTriggerId: v.optional(
          v.pipe(
            ParameterSchema,
            v.description(
              "Globally unique id of the trigger that auto-generates this (a Form Submit, Link Click or Timer listener) if any. Used to make incompatible auto-events work together with trigger filtering based on trigger ids. This value is populated during output generation since the tags implied by triggers don't exist until then. Only valid for Form Submit, Link Click and Timer triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update",
            ),
          ),
        ),
        verticalScrollPercentageList: v.optional(
          v.pipe(
            ParameterSchema,
            v.description(
              'List of integer percentage values for scroll triggers. The trigger will fire when each percentage is reached when the view is scrolled vertically. Only valid for AMP scroll triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
            ),
          ),
        ),
        visibilitySelector: v.optional(
          v.pipe(
            ParameterSchema,
            v.description(
              'A visibility trigger CSS selector (i.e. "#id"). Only valid for AMP Visibility trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
            ),
          ),
        ),
        visiblePercentageMax: v.optional(
          v.pipe(
            ParameterSchema,
            v.description(
              'A visibility trigger maximum percent visibility. Only valid for AMP Visibility trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
            ),
          ),
        ),
        visiblePercentageMin: v.optional(
          v.pipe(
            ParameterSchema,
            v.description(
              'A visibility trigger minimum percent visibility. Only valid for AMP Visibility trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
            ),
          ),
        ),
        waitForTags: v.optional(
          v.pipe(
            ParameterSchema,
            v.description(
              'Whether or not we should delay the form submissions or link opening until all of the tags have fired (by preventing the default action and later simulating the default action). Only valid for Form Submission and Link Click triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
            ),
          ),
        ),
        waitForTagsTimeout: v.optional(
          v.pipe(
            ParameterSchema,
            v.description(
              "How long to wait (in milliseconds) for tags to fire when 'waits_for_tags' above evaluates to true. Only valid for Form Submission and Link Click triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update",
            ),
          ),
        ),
        workspaceId: v.optional(v.pipe(v.string(), v.description('GTM Workspace ID.'))),
      }),
    )
    .output(TriggerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentUserPermissions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListUserPermissionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentUserPermissions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        accountAccess: v.optional(
          v.pipe(
            AccountAccessSchema,
            v.description(
              'GTM Account access permissions. @mutable tagmanager.accounts.permissions.create @mutable tagmanager.accounts.permissions.update',
            ),
          ),
        ),
        accountId: v.optional(
          v.pipe(v.string(), v.description('The Account ID uniquely identifies the GTM Account.')),
        ),
        containerAccess: v.optional(
          v.pipe(
            v.array(ContainerAccessSchema),
            v.description(
              'GTM Container access permissions. @mutable tagmanager.accounts.permissions.create @mutable tagmanager.accounts.permissions.update',
            ),
          ),
        ),
        emailAddress: v.optional(
          v.pipe(
            v.string(),
            v.description("User's email address. @mutable tagmanager.accounts.permissions.create"),
          ),
        ),
        path: v.optional(
          v.pipe(v.string(), v.description("GTM UserPermission's API relative path.")),
        ),
      }),
    )
    .output(UserPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentVariables: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListVariablesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentVariables: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        accountId: v.optional(v.pipe(v.string(), v.description('GTM Account ID.'))),
        containerId: v.optional(v.pipe(v.string(), v.description('GTM Container ID.'))),
        disablingTriggerId: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'For mobile containers only: A list of trigger IDs for disabling conditional variables; the variable is enabled if one of the enabling trigger is true while all the disabling trigger are false. Treated as an unordered set. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
            ),
          ),
        ),
        enablingTriggerId: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'For mobile containers only: A list of trigger IDs for enabling conditional variables; the variable is enabled if one of the enabling triggers is true while all the disabling triggers are false. Treated as an unordered set. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
            ),
          ),
        ),
        fingerprint: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The fingerprint of the GTM Variable as computed at storage time. This value is recomputed whenever the variable is modified.',
            ),
          ),
        ),
        formatValue: v.optional(
          v.pipe(
            VariableFormatValueSchema,
            v.description('Option to convert a variable value to other value.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Variable display name. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
            ),
          ),
        ),
        notes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'User notes on how to apply this variable in the container. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
            ),
          ),
        ),
        parameter: v.optional(
          v.pipe(
            v.array(ParameterSchema),
            v.description(
              "The variable's parameters. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update",
            ),
          ),
        ),
        parentFolderId: v.optional(v.pipe(v.string(), v.description('Parent folder id.'))),
        path: v.optional(v.pipe(v.string(), v.description("GTM Variable's API relative path."))),
        scheduleEndMs: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The end timestamp in milliseconds to schedule a variable. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
            ),
          ),
        ),
        scheduleStartMs: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The start timestamp in milliseconds to schedule a variable. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
            ),
          ),
        ),
        tagManagerUrl: v.optional(
          v.pipe(v.string(), v.description('Auto generated link to the tag manager UI')),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'GTM Variable Type. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
            ),
          ),
        ),
        variableId: v.optional(
          v.pipe(
            v.string(),
            v.description('The Variable ID uniquely identifies the GTM Variable.'),
          ),
        ),
        workspaceId: v.optional(v.pipe(v.string(), v.description('GTM Workspace ID.'))),
      }),
    )
    .output(VariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentVersionHeaders: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        includeDeleted: v.optional(v.boolean()),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListContainerVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentVersionHeadersLatest: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
      }),
    )
    .output(ContainerVersionHeaderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentVersionsLive: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
      }),
    )
    .output(ContainerVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentWorkspaces: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListWorkspacesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentWorkspaces: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        accountId: v.optional(v.pipe(v.string(), v.description('GTM Account ID.'))),
        containerId: v.optional(v.pipe(v.string(), v.description('GTM Container ID.'))),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Workspace description. @mutable tagmanager.accounts.containers.workspaces.create @mutable tagmanager.accounts.containers.workspaces.update',
            ),
          ),
        ),
        fingerprint: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The fingerprint of the GTM Workspace as computed at storage time. This value is recomputed whenever the workspace is modified.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Workspace display name. @mutable tagmanager.accounts.containers.workspaces.create @mutable tagmanager.accounts.containers.workspaces.update',
            ),
          ),
        ),
        path: v.optional(v.pipe(v.string(), v.description("GTM Workspace's API relative path."))),
        tagManagerUrl: v.optional(
          v.pipe(v.string(), v.description('Auto generated link to the tag manager UI')),
        ),
        workspaceId: v.optional(
          v.pipe(
            v.string(),
            v.description('The Workspace ID uniquely identifies the GTM Workspace.'),
          ),
        ),
      }),
    )
    .output(WorkspaceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentZones: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListZonesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentZones: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        accountId: v.optional(v.pipe(v.string(), v.description('GTM Account ID.'))),
        boundary: v.optional(v.pipe(ZoneBoundarySchema, v.description("This Zone's boundary."))),
        childContainer: v.optional(
          v.pipe(
            v.array(ZoneChildContainerSchema),
            v.description('Containers that are children of this Zone.'),
          ),
        ),
        containerId: v.optional(v.pipe(v.string(), v.description('GTM Container ID.'))),
        fingerprint: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The fingerprint of the GTM Zone as computed at storage time. This value is recomputed whenever the zone is modified.',
            ),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Zone display name.'))),
        notes: v.optional(
          v.pipe(
            v.string(),
            v.description('User notes on how to apply this zone in the container.'),
          ),
        ),
        path: v.optional(v.pipe(v.string(), v.description("GTM Zone's API relative path."))),
        tagManagerUrl: v.optional(
          v.pipe(v.string(), v.description('Auto generated link to the tag manager UI')),
        ),
        typeRestriction: v.optional(
          v.pipe(ZoneTypeRestrictionSchema, v.description("This Zone's type restrictions.")),
        ),
        workspaceId: v.optional(v.pipe(v.string(), v.description('GTM Workspace ID.'))),
        zoneId: v.optional(
          v.pipe(v.string(), v.description('The Zone ID uniquely identifies the GTM Zone.')),
        ),
      }),
    )
    .output(ZoneSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2Path: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        path: v.string(),
        containerVersionId: v.optional(v.string()),
      }),
    )
    .output(UserPermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTagmanagerV2Path: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        path: v.string(),
        fingerprint: v.optional(v.string()),
        accountAccess: v.optional(
          v.pipe(
            AccountAccessSchema,
            v.description(
              'GTM Account access permissions. @mutable tagmanager.accounts.permissions.create @mutable tagmanager.accounts.permissions.update',
            ),
          ),
        ),
        accountId: v.optional(
          v.pipe(v.string(), v.description('The Account ID uniquely identifies the GTM Account.')),
        ),
        containerAccess: v.optional(
          v.pipe(
            v.array(ContainerAccessSchema),
            v.description(
              'GTM Container access permissions. @mutable tagmanager.accounts.permissions.create @mutable tagmanager.accounts.permissions.update',
            ),
          ),
        ),
        emailAddress: v.optional(
          v.pipe(
            v.string(),
            v.description("User's email address. @mutable tagmanager.accounts.permissions.create"),
          ),
        ),
      }),
    )
    .output(UserPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagmanagerV2Path: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        path: v.string(),
        type: v.optional(
          v.array(
            v.picklist([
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
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathBuiltInVariablesRevert: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        path: v.string(),
        type: v.optional(
          v.picklist([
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
        ),
      }),
    )
    .output(RevertBuiltInVariableResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2PathStatus: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        path: v.string(),
      }),
    )
    .output(GetWorkspaceStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathCombine: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        path: v.string(),
        allowUserPermissionFeatureUpdate: v.optional(v.boolean()),
        containerId: v.optional(v.string()),
        settingSource: v.optional(v.picklist(['settingSourceUnspecified', 'current', 'other'])),
      }),
    )
    .output(ContainerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathCreateVersion: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        path: v.string(),
        name: v.optional(
          v.pipe(v.string(), v.description('The name of the container version to be created.')),
        ),
        notes: v.optional(
          v.pipe(v.string(), v.description('The notes of the container version to be created.')),
        ),
      }),
    )
    .output(CreateContainerVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathEntities: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        path: v.string(),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(FolderEntitiesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathMoveEntitiesToFolder: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        path: v.string(),
        tagId: v.optional(v.array(v.string())),
        triggerId: v.optional(v.array(v.string())),
        variableId: v.optional(v.array(v.string())),
        accountId: v.optional(v.pipe(v.string(), v.description('GTM Account ID.'))),
        containerId: v.optional(v.pipe(v.string(), v.description('GTM Container ID.'))),
        fingerprint: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The fingerprint of the GTM Folder as computed at storage time. This value is recomputed whenever the folder is modified.',
            ),
          ),
        ),
        folderId: v.optional(
          v.pipe(v.string(), v.description('The Folder ID uniquely identifies the GTM Folder.')),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Folder display name. @mutable tagmanager.accounts.containers.workspaces.folders.create @mutable tagmanager.accounts.containers.workspaces.folders.update',
            ),
          ),
        ),
        notes: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'User notes on how to apply this folder in the container. @mutable tagmanager.accounts.containers.workspaces.folders.create @mutable tagmanager.accounts.containers.workspaces.folders.update',
            ),
          ),
        ),
        tagManagerUrl: v.optional(
          v.pipe(v.string(), v.description('Auto generated link to the tag manager UI')),
        ),
        workspaceId: v.optional(v.pipe(v.string(), v.description('GTM Workspace ID.'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathMoveTagId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        path: v.string(),
        allowUserPermissionFeatureUpdate: v.optional(v.boolean()),
        copySettings: v.optional(v.boolean()),
        copyTermsOfService: v.optional(v.boolean()),
        copyUsers: v.optional(v.boolean()),
        tagId: v.optional(v.string()),
        tagName: v.optional(v.string()),
      }),
    )
    .output(ContainerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathPublish: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        path: v.string(),
        fingerprint: v.optional(v.string()),
      }),
    )
    .output(PublishContainerVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathQuickPreview: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        path: v.string(),
      }),
    )
    .output(QuickPreviewResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathReauthorize: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        path: v.string(),
        accountId: v.optional(v.pipe(v.string(), v.description('GTM Account ID.'))),
        authorizationCode: v.optional(
          v.pipe(v.string(), v.description('The environment authorization code.')),
        ),
        authorizationTimestamp: v.optional(
          v.pipe(
            v.string(),
            v.description('The last update time-stamp for the authorization code.'),
          ),
        ),
        containerId: v.optional(v.pipe(v.string(), v.description('GTM Container ID.'))),
        containerVersionId: v.optional(
          v.pipe(v.string(), v.description('Represents a link to a container version.')),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The environment description. Can be set or changed only on USER type environments. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
            ),
          ),
        ),
        enableDebug: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether or not to enable debug by default for the environment. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
            ),
          ),
        ),
        environmentId: v.optional(
          v.pipe(
            v.string(),
            v.description('GTM Environment ID uniquely identifies the GTM Environment.'),
          ),
        ),
        fingerprint: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The fingerprint of the GTM environment as computed at storage time. This value is recomputed whenever the environment is modified.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The environment display name. Can be set or changed only on USER type environments. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
            ),
          ),
        ),
        tagManagerUrl: v.optional(
          v.pipe(v.string(), v.description('Auto generated link to the tag manager UI')),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['user', 'live', 'latest', 'workspace']),
            v.description('The type of this environment.'),
          ),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Default preview page url for the environment. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
            ),
          ),
        ),
        workspaceId: v.optional(
          v.pipe(v.string(), v.description('Represents a link to a quick preview of a workspace.')),
        ),
      }),
    )
    .output(EnvironmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathResolveConflict: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        path: v.string(),
        fingerprint: v.optional(v.string()),
        changeStatus: v.optional(
          v.pipe(
            v.picklist(['changeStatusUnspecified', 'none', 'added', 'deleted', 'updated']),
            v.description('Represents how the entity has been changed in the workspace.'),
          ),
        ),
        client: v.optional(
          v.pipe(ClientSchema, v.description('The client being represented by the entity.')),
        ),
        folder: v.optional(
          v.pipe(FolderSchema, v.description('The folder being represented by the entity.')),
        ),
        tag: v.optional(
          v.pipe(TagSchema, v.description('The tag being represented by the entity.')),
        ),
        trigger: v.optional(
          v.pipe(TriggerSchema, v.description('The trigger being represented by the entity.')),
        ),
        variable: v.optional(
          v.pipe(VariableSchema, v.description('The variable being represented by the entity.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathRevert: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        path: v.string(),
        fingerprint: v.optional(v.string()),
      }),
    )
    .output(RevertZoneResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathSetLatest: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        path: v.string(),
      }),
    )
    .output(ContainerVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2PathSnippet: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        path: v.string(),
      }),
    )
    .output(GetContainerSnippetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathSync: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        path: v.string(),
      }),
    )
    .output(SyncWorkspaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathUndelete: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        path: v.string(),
      }),
    )
    .output(ContainerVersionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
