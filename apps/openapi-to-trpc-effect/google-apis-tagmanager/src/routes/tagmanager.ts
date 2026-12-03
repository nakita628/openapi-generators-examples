import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          includeGoogleTags: Schema.optionalKey(Schema.Boolean),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListAccountsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2AccountsContainersLookup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          destinationId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContainerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentBuiltInVariables: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListEnabledBuiltInVariablesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentBuiltInVariables: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          type: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateBuiltInVariableResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentClients: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListClientsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentClients: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          accountId: Schema.optionalKey(Schema.String.annotate({ description: 'GTM Account ID.' })),
          clientId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The Client ID uniquely identifies the GTM client.',
            }),
          ),
          containerId: Schema.optionalKey(
            Schema.String.annotate({ description: 'GTM Container ID.' }),
          ),
          fingerprint: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The fingerprint of the GTM Client as computed at storage time. This value is recomputed whenever the client is modified.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Client display name. @mutable tagmanager.accounts.containers.workspaces.clients.create @mutable tagmanager.accounts.containers.workspaces.clients.update',
            }),
          ),
          notes: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'User notes on how to apply this tag in the container. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
            }),
          ),
          parameter: Schema.optionalKey(
            Schema.Array(ParameterSchema).annotate({
              description:
                "The client's parameters. @mutable tagmanager.accounts.containers.workspaces.clients.create @mutable tagmanager.accounts.containers.workspaces.clients.update",
            }),
          ),
          parentFolderId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Parent folder id.' }),
          ),
          path: Schema.optionalKey(
            Schema.String.annotate({ description: "GTM client's API relative path." }),
          ),
          priority: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Priority determines relative firing order. @mutable tagmanager.accounts.containers.workspaces.clients.create @mutable tagmanager.accounts.containers.workspaces.clients.update',
            }),
          ),
          tagManagerUrl: Schema.optionalKey(
            Schema.String.annotate({ description: 'Auto generated link to the tag manager UI' }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Client type. @mutable tagmanager.accounts.containers.workspaces.clients.create @mutable tagmanager.accounts.containers.workspaces.clients.update',
            }),
          ),
          workspaceId: Schema.optionalKey(
            Schema.String.annotate({ description: 'GTM Workspace ID.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClientSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentContainers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListContainersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentContainers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          accountId: Schema.optionalKey(Schema.String.annotate({ description: 'GTM Account ID.' })),
          containerId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The Container ID uniquely identifies the GTM Container.',
            }),
          ),
          domainName: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of domain names associated with the Container. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
            }),
          ),
          features: Schema.optionalKey(
            ContainerFeaturesSchema.annotate({ description: 'Read-only Container feature set.' }),
          ),
          fingerprint: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The fingerprint of the GTM Container as computed at storage time. This value is recomputed whenever the account is modified.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Container display name. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
            }),
          ),
          notes: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Container Notes. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
            }),
          ),
          path: Schema.optionalKey(
            Schema.String.annotate({ description: "GTM Container's API relative path." }),
          ),
          publicId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Container Public ID.' }),
          ),
          tagIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'All Tag IDs that refer to this Container.',
            }),
          ),
          tagManagerUrl: Schema.optionalKey(
            Schema.String.annotate({ description: 'Auto generated link to the tag manager UI' }),
          ),
          taggingServerUrls: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of server-side container URLs for the Container. If multiple URLs are provided, all URL paths must match. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
            }),
          ),
          usageContext: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'usageContextUnspecified',
                'web',
                'android',
                'ios',
                'androidSdk5',
                'iosSdk5',
                'amp',
                'server',
              ]),
            ).annotate({
              description:
                'List of Usage Contexts for the Container. Valid values include: web, android, or ios. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContainerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentDestinations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListDestinationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentDestinationsLink: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          allowUserPermissionFeatureUpdate: Schema.optionalKey(Schema.Boolean),
          destinationId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DestinationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentEnvironments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListEnvironmentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentEnvironments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          accountId: Schema.optionalKey(Schema.String.annotate({ description: 'GTM Account ID.' })),
          authorizationCode: Schema.optionalKey(
            Schema.String.annotate({ description: 'The environment authorization code.' }),
          ),
          authorizationTimestamp: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The last update time-stamp for the authorization code.',
            }),
          ),
          containerId: Schema.optionalKey(
            Schema.String.annotate({ description: 'GTM Container ID.' }),
          ),
          containerVersionId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Represents a link to a container version.' }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The environment description. Can be set or changed only on USER type environments. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
            }),
          ),
          enableDebug: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether or not to enable debug by default for the environment. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
            }),
          ),
          environmentId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'GTM Environment ID uniquely identifies the GTM Environment.',
            }),
          ),
          fingerprint: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The fingerprint of the GTM environment as computed at storage time. This value is recomputed whenever the environment is modified.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The environment display name. Can be set or changed only on USER type environments. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
            }),
          ),
          path: Schema.optionalKey(
            Schema.String.annotate({ description: "GTM Environment's API relative path." }),
          ),
          tagManagerUrl: Schema.optionalKey(
            Schema.String.annotate({ description: 'Auto generated link to the tag manager UI' }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['user', 'live', 'latest', 'workspace']).annotate({
              description: 'The type of this environment.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Default preview page url for the environment. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
            }),
          ),
          workspaceId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Represents a link to a quick preview of a workspace.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvironmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentFolders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListFoldersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentFolders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          accountId: Schema.optionalKey(Schema.String.annotate({ description: 'GTM Account ID.' })),
          containerId: Schema.optionalKey(
            Schema.String.annotate({ description: 'GTM Container ID.' }),
          ),
          fingerprint: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The fingerprint of the GTM Folder as computed at storage time. This value is recomputed whenever the folder is modified.',
            }),
          ),
          folderId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The Folder ID uniquely identifies the GTM Folder.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Folder display name. @mutable tagmanager.accounts.containers.workspaces.folders.create @mutable tagmanager.accounts.containers.workspaces.folders.update',
            }),
          ),
          notes: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'User notes on how to apply this folder in the container. @mutable tagmanager.accounts.containers.workspaces.folders.create @mutable tagmanager.accounts.containers.workspaces.folders.update',
            }),
          ),
          path: Schema.optionalKey(
            Schema.String.annotate({ description: "GTM Folder's API relative path." }),
          ),
          tagManagerUrl: Schema.optionalKey(
            Schema.String.annotate({ description: 'Auto generated link to the tag manager UI' }),
          ),
          workspaceId: Schema.optionalKey(
            Schema.String.annotate({ description: 'GTM Workspace ID.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FolderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentGtagConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListGtagConfigResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentGtagConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Google tag account ID.' }),
          ),
          containerId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Google tag container ID.' }),
          ),
          fingerprint: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The fingerprint of the Google tag config as computed at storage time. This value is recomputed whenever the config is modified.',
            }),
          ),
          gtagConfigId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID uniquely identifies the Google tag config.',
            }),
          ),
          parameter: Schema.optionalKey(
            Schema.Array(ParameterSchema).annotate({
              description:
                "The Google tag config's parameters. @mutable tagmanager.accounts.containers.workspaces.gtag_config.create @mutable tagmanager.accounts.containers.workspaces.gtag_config.update",
            }),
          ),
          path: Schema.optionalKey(
            Schema.String.annotate({ description: "Google tag config's API relative path." }),
          ),
          tagManagerUrl: Schema.optionalKey(
            Schema.String.annotate({ description: 'Auto generated link to the tag manager UI' }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Google tag config type. @required tagmanager.accounts.containers.workspaces.gtag_config.create @required tagmanager.accounts.containers.workspaces.gtag_config.update @mutable tagmanager.accounts.containers.workspaces.gtag_config.create @mutable tagmanager.accounts.containers.workspaces.gtag_config.update',
            }),
          ),
          workspaceId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Google tag workspace ID. Only used by GTM containers. Set to 0 otherwise.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GtagConfigSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListTagsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          accountId: Schema.optionalKey(Schema.String.annotate({ description: 'GTM Account ID.' })),
          blockingRuleId: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Blocking rule IDs. If any of the listed rules evaluate to true, the tag will not fire. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
            }),
          ),
          blockingTriggerId: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Blocking trigger IDs. If any of the listed triggers evaluate to true, the tag will not fire. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
            }),
          ),
          consentSettings: Schema.optionalKey(
            TagConsentSettingSchema.annotate({
              description:
                'Consent settings of a tag. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
            }),
          ),
          containerId: Schema.optionalKey(
            Schema.String.annotate({ description: 'GTM Container ID.' }),
          ),
          fingerprint: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The fingerprint of the GTM Tag as computed at storage time. This value is recomputed whenever the tag is modified.',
            }),
          ),
          firingRuleId: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Firing rule IDs. A tag will fire when any of the listed rules are true and all of its blockingRuleIds (if any specified) are false. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
            }),
          ),
          firingTriggerId: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Firing trigger IDs. A tag will fire when any of the listed triggers are true and all of its blockingTriggerIds (if any specified) are false. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
            }),
          ),
          liveOnly: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If set to true, this tag will only fire in the live environment (e.g. not in preview or debug mode). @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
            }),
          ),
          monitoringMetadata: Schema.optionalKey(
            ParameterSchema.annotate({
              description:
                'A map of key-value pairs of tag metadata to be included in the event data for tag monitoring. Notes: - This parameter must be type MAP. - Each parameter in the map are type TEMPLATE, however cannot contain variable references. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
            }),
          ),
          monitoringMetadataTagNameKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If non-empty, then the tag display name will be included in the monitoring metadata map using the key specified. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Tag display name. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
            }),
          ),
          notes: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'User notes on how to apply this tag in the container. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
            }),
          ),
          parameter: Schema.optionalKey(
            Schema.Array(ParameterSchema).annotate({
              description:
                "The tag's parameters. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update",
            }),
          ),
          parentFolderId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Parent folder id.' }),
          ),
          path: Schema.optionalKey(
            Schema.String.annotate({ description: "GTM Tag's API relative path." }),
          ),
          paused: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates whether the tag is paused, which prevents the tag from firing. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
            }),
          ),
          priority: Schema.optionalKey(
            ParameterSchema.annotate({
              description:
                "User defined numeric priority of the tag. Tags are fired asynchronously in order of priority. Tags with higher numeric value fire first. A tag's priority can be a positive or negative value. The default value is 0. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update",
            }),
          ),
          scheduleEndMs: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The end timestamp in milliseconds to schedule a tag. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
            }),
          ),
          scheduleStartMs: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The start timestamp in milliseconds to schedule a tag. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
            }),
          ),
          setupTag: Schema.optionalKey(
            Schema.Array(SetupTagSchema).annotate({
              description: 'The list of setup tags. Currently we only allow one.',
            }),
          ),
          tagFiringOption: Schema.optionalKey(
            Schema.Literals([
              'tagFiringOptionUnspecified',
              'unlimited',
              'oncePerEvent',
              'oncePerLoad',
            ]).annotate({ description: 'Option to fire this tag.' }),
          ),
          tagId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The Tag ID uniquely identifies the GTM Tag.' }),
          ),
          tagManagerUrl: Schema.optionalKey(
            Schema.String.annotate({ description: 'Auto generated link to the tag manager UI' }),
          ),
          teardownTag: Schema.optionalKey(
            Schema.Array(TeardownTagSchema).annotate({
              description: 'The list of teardown tags. Currently we only allow one.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'GTM Tag Type. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
            }),
          ),
          workspaceId: Schema.optionalKey(
            Schema.String.annotate({ description: 'GTM Workspace ID.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListTemplatesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          accountId: Schema.optionalKey(Schema.String.annotate({ description: 'GTM Account ID.' })),
          containerId: Schema.optionalKey(
            Schema.String.annotate({ description: 'GTM Container ID.' }),
          ),
          fingerprint: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The fingerprint of the GTM Custom Template as computed at storage time. This value is recomputed whenever the template is modified.',
            }),
          ),
          galleryReference: Schema.optionalKey(
            GalleryReferenceSchema.annotate({
              description: 'A reference to the Community Template Gallery entry.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Custom Template display name.' }),
          ),
          path: Schema.optionalKey(
            Schema.String.annotate({ description: "GTM Custom Template's API relative path." }),
          ),
          tagManagerUrl: Schema.optionalKey(
            Schema.String.annotate({ description: 'Auto generated link to the tag manager UI' }),
          ),
          templateData: Schema.optionalKey(
            Schema.String.annotate({ description: 'The custom template in text format.' }),
          ),
          templateId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The Custom Template ID uniquely identifies the GTM custom template.',
            }),
          ),
          workspaceId: Schema.optionalKey(
            Schema.String.annotate({ description: 'GTM Workspace ID.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentTriggers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListTriggersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentTriggers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          accountId: Schema.optionalKey(Schema.String.annotate({ description: 'GTM Account ID.' })),
          autoEventFilter: Schema.optionalKey(
            Schema.Array(ConditionSchema).annotate({
              description:
                'Used in the case of auto event tracking. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
            }),
          ),
          checkValidation: Schema.optionalKey(
            ParameterSchema.annotate({
              description:
                'Whether or not we should only fire tags if the form submit or link click event is not cancelled by some other event handler (e.g. because of validation). Only valid for Form Submission and Link Click triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
            }),
          ),
          containerId: Schema.optionalKey(
            Schema.String.annotate({ description: 'GTM Container ID.' }),
          ),
          continuousTimeMinMilliseconds: Schema.optionalKey(
            ParameterSchema.annotate({
              description:
                'A visibility trigger minimum continuous visible time (in milliseconds). Only valid for AMP Visibility trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
            }),
          ),
          customEventFilter: Schema.optionalKey(
            Schema.Array(ConditionSchema).annotate({
              description:
                'Used in the case of custom event, which is fired iff all Conditions are true. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
            }),
          ),
          eventName: Schema.optionalKey(
            ParameterSchema.annotate({
              description:
                'Name of the GTM event that is fired. Only valid for Timer triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
            }),
          ),
          filter: Schema.optionalKey(
            Schema.Array(ConditionSchema).annotate({
              description:
                'The trigger will only fire iff all Conditions are true. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
            }),
          ),
          fingerprint: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The fingerprint of the GTM Trigger as computed at storage time. This value is recomputed whenever the trigger is modified.',
            }),
          ),
          horizontalScrollPercentageList: Schema.optionalKey(
            ParameterSchema.annotate({
              description:
                'List of integer percentage values for scroll triggers. The trigger will fire when each percentage is reached when the view is scrolled horizontally. Only valid for AMP scroll triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
            }),
          ),
          interval: Schema.optionalKey(
            ParameterSchema.annotate({
              description:
                'Time between triggering recurring Timer Events (in milliseconds). Only valid for Timer triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
            }),
          ),
          intervalSeconds: Schema.optionalKey(
            ParameterSchema.annotate({
              description:
                'Time between Timer Events to fire (in seconds). Only valid for AMP Timer trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
            }),
          ),
          limit: Schema.optionalKey(
            ParameterSchema.annotate({
              description:
                'Limit of the number of GTM events this Timer Trigger will fire. If no limit is set, we will continue to fire GTM events until the user leaves the page. Only valid for Timer triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
            }),
          ),
          maxTimerLengthSeconds: Schema.optionalKey(
            ParameterSchema.annotate({
              description:
                'Max time to fire Timer Events (in seconds). Only valid for AMP Timer trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Trigger display name. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
            }),
          ),
          notes: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'User notes on how to apply this trigger in the container. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
            }),
          ),
          parameter: Schema.optionalKey(
            Schema.Array(ParameterSchema).annotate({
              description:
                'Additional parameters. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
            }),
          ),
          parentFolderId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Parent folder id.' }),
          ),
          path: Schema.optionalKey(
            Schema.String.annotate({ description: "GTM Trigger's API relative path." }),
          ),
          selector: Schema.optionalKey(
            ParameterSchema.annotate({
              description:
                'A click trigger CSS selector (i.e. "a", "button" etc.). Only valid for AMP Click trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
            }),
          ),
          tagManagerUrl: Schema.optionalKey(
            Schema.String.annotate({ description: 'Auto generated link to the tag manager UI' }),
          ),
          totalTimeMinMilliseconds: Schema.optionalKey(
            ParameterSchema.annotate({
              description:
                'A visibility trigger minimum total visible time (in milliseconds). Only valid for AMP Visibility trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
            }),
          ),
          triggerId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The Trigger ID uniquely identifies the GTM Trigger.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                'Defines the data layer event that causes this trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
            }),
          ),
          uniqueTriggerId: Schema.optionalKey(
            ParameterSchema.annotate({
              description:
                "Globally unique id of the trigger that auto-generates this (a Form Submit, Link Click or Timer listener) if any. Used to make incompatible auto-events work together with trigger filtering based on trigger ids. This value is populated during output generation since the tags implied by triggers don't exist until then. Only valid for Form Submit, Link Click and Timer triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update",
            }),
          ),
          verticalScrollPercentageList: Schema.optionalKey(
            ParameterSchema.annotate({
              description:
                'List of integer percentage values for scroll triggers. The trigger will fire when each percentage is reached when the view is scrolled vertically. Only valid for AMP scroll triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
            }),
          ),
          visibilitySelector: Schema.optionalKey(
            ParameterSchema.annotate({
              description:
                'A visibility trigger CSS selector (i.e. "#id"). Only valid for AMP Visibility trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
            }),
          ),
          visiblePercentageMax: Schema.optionalKey(
            ParameterSchema.annotate({
              description:
                'A visibility trigger maximum percent visibility. Only valid for AMP Visibility trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
            }),
          ),
          visiblePercentageMin: Schema.optionalKey(
            ParameterSchema.annotate({
              description:
                'A visibility trigger minimum percent visibility. Only valid for AMP Visibility trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
            }),
          ),
          waitForTags: Schema.optionalKey(
            ParameterSchema.annotate({
              description:
                'Whether or not we should delay the form submissions or link opening until all of the tags have fired (by preventing the default action and later simulating the default action). Only valid for Form Submission and Link Click triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
            }),
          ),
          waitForTagsTimeout: Schema.optionalKey(
            ParameterSchema.annotate({
              description:
                "How long to wait (in milliseconds) for tags to fire when 'waits_for_tags' above evaluates to true. Only valid for Form Submission and Link Click triggers. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update",
            }),
          ),
          workspaceId: Schema.optionalKey(
            Schema.String.annotate({ description: 'GTM Workspace ID.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TriggerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentUserPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListUserPermissionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentUserPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          accountAccess: Schema.optionalKey(
            AccountAccessSchema.annotate({
              description:
                'GTM Account access permissions. @mutable tagmanager.accounts.permissions.create @mutable tagmanager.accounts.permissions.update',
            }),
          ),
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The Account ID uniquely identifies the GTM Account.',
            }),
          ),
          containerAccess: Schema.optionalKey(
            Schema.Array(ContainerAccessSchema).annotate({
              description:
                'GTM Container access permissions. @mutable tagmanager.accounts.permissions.create @mutable tagmanager.accounts.permissions.update',
            }),
          ),
          emailAddress: Schema.optionalKey(
            Schema.String.annotate({
              description: "User's email address. @mutable tagmanager.accounts.permissions.create",
            }),
          ),
          path: Schema.optionalKey(
            Schema.String.annotate({ description: "GTM UserPermission's API relative path." }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserPermissionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentVariables: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListVariablesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentVariables: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          accountId: Schema.optionalKey(Schema.String.annotate({ description: 'GTM Account ID.' })),
          containerId: Schema.optionalKey(
            Schema.String.annotate({ description: 'GTM Container ID.' }),
          ),
          disablingTriggerId: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'For mobile containers only: A list of trigger IDs for disabling conditional variables; the variable is enabled if one of the enabling trigger is true while all the disabling trigger are false. Treated as an unordered set. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
            }),
          ),
          enablingTriggerId: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'For mobile containers only: A list of trigger IDs for enabling conditional variables; the variable is enabled if one of the enabling triggers is true while all the disabling triggers are false. Treated as an unordered set. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
            }),
          ),
          fingerprint: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The fingerprint of the GTM Variable as computed at storage time. This value is recomputed whenever the variable is modified.',
            }),
          ),
          formatValue: Schema.optionalKey(
            VariableFormatValueSchema.annotate({
              description: 'Option to convert a variable value to other value.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Variable display name. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
            }),
          ),
          notes: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'User notes on how to apply this variable in the container. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
            }),
          ),
          parameter: Schema.optionalKey(
            Schema.Array(ParameterSchema).annotate({
              description:
                "The variable's parameters. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update",
            }),
          ),
          parentFolderId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Parent folder id.' }),
          ),
          path: Schema.optionalKey(
            Schema.String.annotate({ description: "GTM Variable's API relative path." }),
          ),
          scheduleEndMs: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The end timestamp in milliseconds to schedule a variable. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
            }),
          ),
          scheduleStartMs: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The start timestamp in milliseconds to schedule a variable. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
            }),
          ),
          tagManagerUrl: Schema.optionalKey(
            Schema.String.annotate({ description: 'Auto generated link to the tag manager UI' }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'GTM Variable Type. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
            }),
          ),
          variableId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The Variable ID uniquely identifies the GTM Variable.',
            }),
          ),
          workspaceId: Schema.optionalKey(
            Schema.String.annotate({ description: 'GTM Workspace ID.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VariableSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentVersionHeaders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          includeDeleted: Schema.optionalKey(Schema.Boolean),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListContainerVersionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentVersionHeadersLatest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContainerVersionHeaderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentVersionsLive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContainerVersionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentWorkspaces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListWorkspacesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentWorkspaces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          accountId: Schema.optionalKey(Schema.String.annotate({ description: 'GTM Account ID.' })),
          containerId: Schema.optionalKey(
            Schema.String.annotate({ description: 'GTM Container ID.' }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Workspace description. @mutable tagmanager.accounts.containers.workspaces.create @mutable tagmanager.accounts.containers.workspaces.update',
            }),
          ),
          fingerprint: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The fingerprint of the GTM Workspace as computed at storage time. This value is recomputed whenever the workspace is modified.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Workspace display name. @mutable tagmanager.accounts.containers.workspaces.create @mutable tagmanager.accounts.containers.workspaces.update',
            }),
          ),
          path: Schema.optionalKey(
            Schema.String.annotate({ description: "GTM Workspace's API relative path." }),
          ),
          tagManagerUrl: Schema.optionalKey(
            Schema.String.annotate({ description: 'Auto generated link to the tag manager UI' }),
          ),
          workspaceId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The Workspace ID uniquely identifies the GTM Workspace.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkspaceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2ParentZones: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListZonesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2ParentZones: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          accountId: Schema.optionalKey(Schema.String.annotate({ description: 'GTM Account ID.' })),
          boundary: Schema.optionalKey(
            ZoneBoundarySchema.annotate({ description: "This Zone's boundary." }),
          ),
          childContainer: Schema.optionalKey(
            Schema.Array(ZoneChildContainerSchema).annotate({
              description: 'Containers that are children of this Zone.',
            }),
          ),
          containerId: Schema.optionalKey(
            Schema.String.annotate({ description: 'GTM Container ID.' }),
          ),
          fingerprint: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The fingerprint of the GTM Zone as computed at storage time. This value is recomputed whenever the zone is modified.',
            }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Zone display name.' })),
          notes: Schema.optionalKey(
            Schema.String.annotate({
              description: 'User notes on how to apply this zone in the container.',
            }),
          ),
          path: Schema.optionalKey(
            Schema.String.annotate({ description: "GTM Zone's API relative path." }),
          ),
          tagManagerUrl: Schema.optionalKey(
            Schema.String.annotate({ description: 'Auto generated link to the tag manager UI' }),
          ),
          typeRestriction: Schema.optionalKey(
            ZoneTypeRestrictionSchema.annotate({ description: "This Zone's type restrictions." }),
          ),
          workspaceId: Schema.optionalKey(
            Schema.String.annotate({ description: 'GTM Workspace ID.' }),
          ),
          zoneId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The Zone ID uniquely identifies the GTM Zone.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ZoneSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2Path: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          path: Schema.String,
          containerVersionId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserPermissionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTagmanagerV2Path: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          path: Schema.String,
          fingerprint: Schema.optionalKey(Schema.String),
          accountAccess: Schema.optionalKey(
            AccountAccessSchema.annotate({
              description:
                'GTM Account access permissions. @mutable tagmanager.accounts.permissions.create @mutable tagmanager.accounts.permissions.update',
            }),
          ),
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The Account ID uniquely identifies the GTM Account.',
            }),
          ),
          containerAccess: Schema.optionalKey(
            Schema.Array(ContainerAccessSchema).annotate({
              description:
                'GTM Container access permissions. @mutable tagmanager.accounts.permissions.create @mutable tagmanager.accounts.permissions.update',
            }),
          ),
          emailAddress: Schema.optionalKey(
            Schema.String.annotate({
              description: "User's email address. @mutable tagmanager.accounts.permissions.create",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserPermissionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagmanagerV2Path: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          path: Schema.String,
          type: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathBuiltInVariablesRevert: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          path: Schema.String,
          type: Schema.optionalKey(
            Schema.Literals([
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
      ),
    )
    .output(Schema.toStandardSchemaV1(RevertBuiltInVariableResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2PathStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          path: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetWorkspaceStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathCombine: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          path: Schema.String,
          allowUserPermissionFeatureUpdate: Schema.optionalKey(Schema.Boolean),
          containerId: Schema.optionalKey(Schema.String),
          settingSource: Schema.optionalKey(
            Schema.Literals(['settingSourceUnspecified', 'current', 'other']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContainerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathCreateVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          path: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the container version to be created.',
            }),
          ),
          notes: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The notes of the container version to be created.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateContainerVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathEntities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          path: Schema.String,
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FolderEntitiesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathMoveEntitiesToFolder: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          path: Schema.String,
          tagId: Schema.optionalKey(Schema.Array(Schema.String)),
          triggerId: Schema.optionalKey(Schema.Array(Schema.String)),
          variableId: Schema.optionalKey(Schema.Array(Schema.String)),
          accountId: Schema.optionalKey(Schema.String.annotate({ description: 'GTM Account ID.' })),
          containerId: Schema.optionalKey(
            Schema.String.annotate({ description: 'GTM Container ID.' }),
          ),
          fingerprint: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The fingerprint of the GTM Folder as computed at storage time. This value is recomputed whenever the folder is modified.',
            }),
          ),
          folderId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The Folder ID uniquely identifies the GTM Folder.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Folder display name. @mutable tagmanager.accounts.containers.workspaces.folders.create @mutable tagmanager.accounts.containers.workspaces.folders.update',
            }),
          ),
          notes: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'User notes on how to apply this folder in the container. @mutable tagmanager.accounts.containers.workspaces.folders.create @mutable tagmanager.accounts.containers.workspaces.folders.update',
            }),
          ),
          tagManagerUrl: Schema.optionalKey(
            Schema.String.annotate({ description: 'Auto generated link to the tag manager UI' }),
          ),
          workspaceId: Schema.optionalKey(
            Schema.String.annotate({ description: 'GTM Workspace ID.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathMoveTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          path: Schema.String,
          allowUserPermissionFeatureUpdate: Schema.optionalKey(Schema.Boolean),
          copySettings: Schema.optionalKey(Schema.Boolean),
          copyTermsOfService: Schema.optionalKey(Schema.Boolean),
          copyUsers: Schema.optionalKey(Schema.Boolean),
          tagId: Schema.optionalKey(Schema.String),
          tagName: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContainerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathPublish: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          path: Schema.String,
          fingerprint: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublishContainerVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathQuickPreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          path: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QuickPreviewResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathReauthorize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          path: Schema.String,
          accountId: Schema.optionalKey(Schema.String.annotate({ description: 'GTM Account ID.' })),
          authorizationCode: Schema.optionalKey(
            Schema.String.annotate({ description: 'The environment authorization code.' }),
          ),
          authorizationTimestamp: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The last update time-stamp for the authorization code.',
            }),
          ),
          containerId: Schema.optionalKey(
            Schema.String.annotate({ description: 'GTM Container ID.' }),
          ),
          containerVersionId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Represents a link to a container version.' }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The environment description. Can be set or changed only on USER type environments. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
            }),
          ),
          enableDebug: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether or not to enable debug by default for the environment. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
            }),
          ),
          environmentId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'GTM Environment ID uniquely identifies the GTM Environment.',
            }),
          ),
          fingerprint: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The fingerprint of the GTM environment as computed at storage time. This value is recomputed whenever the environment is modified.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The environment display name. Can be set or changed only on USER type environments. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
            }),
          ),
          tagManagerUrl: Schema.optionalKey(
            Schema.String.annotate({ description: 'Auto generated link to the tag manager UI' }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['user', 'live', 'latest', 'workspace']).annotate({
              description: 'The type of this environment.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Default preview page url for the environment. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
            }),
          ),
          workspaceId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Represents a link to a quick preview of a workspace.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvironmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathResolveConflict: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          path: Schema.String,
          fingerprint: Schema.optionalKey(Schema.String),
          changeStatus: Schema.optionalKey(
            Schema.Literals([
              'changeStatusUnspecified',
              'none',
              'added',
              'deleted',
              'updated',
            ]).annotate({
              description: 'Represents how the entity has been changed in the workspace.',
            }),
          ),
          client: Schema.optionalKey(
            ClientSchema.annotate({ description: 'The client being represented by the entity.' }),
          ),
          folder: Schema.optionalKey(
            FolderSchema.annotate({ description: 'The folder being represented by the entity.' }),
          ),
          tag: Schema.optionalKey(
            TagSchema.annotate({ description: 'The tag being represented by the entity.' }),
          ),
          trigger: Schema.optionalKey(
            TriggerSchema.annotate({ description: 'The trigger being represented by the entity.' }),
          ),
          variable: Schema.optionalKey(
            VariableSchema.annotate({
              description: 'The variable being represented by the entity.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathRevert: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          path: Schema.String,
          fingerprint: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RevertZoneResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathSetLatest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          path: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContainerVersionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagmanagerV2PathSnippet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          path: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetContainerSnippetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathSync: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          path: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SyncWorkspaceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTagmanagerV2PathUndelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          path: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContainerVersionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
