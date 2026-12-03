import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  getTagmanagerV2Accounts: oc
    .route({
      method: 'GET',
      path: '/tagmanager/v2/accounts',
      tags: ['accounts'],
      description: 'Lists all GTM Accounts that a user has access to.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        includeGoogleTags: z.stringbool().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListAccountsResponseSchema),
  getTagmanagerV2AccountsContainersLookup: oc
    .route({
      method: 'GET',
      path: '/tagmanager/v2/accounts/containers:lookup',
      tags: ['accounts'],
      description: 'Looks up a Container by destination ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        destinationId: z.string().exactOptional(),
      }),
    )
    .output(ContainerSchema),
  getTagmanagerV2ParentBuiltInVariables: oc
    .route({
      method: 'GET',
      path: '/tagmanager/v2/{parent}/built_in_variables',
      tags: ['accounts'],
      description: 'Lists all the enabled Built-In Variables of a GTM Container.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListEnabledBuiltInVariablesResponseSchema),
  postTagmanagerV2ParentBuiltInVariables: oc
    .route({
      method: 'POST',
      path: '/tagmanager/v2/{parent}/built_in_variables',
      tags: ['accounts'],
      description: 'Creates one or more GTM Built-In Variables.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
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
            ),
          )
          .exactOptional(),
      }),
    )
    .output(CreateBuiltInVariableResponseSchema),
  getTagmanagerV2ParentClients: oc
    .route({
      method: 'GET',
      path: '/tagmanager/v2/{parent}/clients',
      tags: ['accounts'],
      description: 'Lists all GTM Clients of a GTM container workspace.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListClientsResponseSchema),
  postTagmanagerV2ParentClients: oc
    .route({
      method: 'POST',
      path: '/tagmanager/v2/{parent}/clients',
      tags: ['accounts'],
      description: 'Creates a GTM Client.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
    .output(ClientSchema),
  getTagmanagerV2ParentContainers: oc
    .route({
      method: 'GET',
      path: '/tagmanager/v2/{parent}/containers',
      tags: ['accounts'],
      description: 'Lists all Containers that belongs to a GTM Account.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListContainersResponseSchema),
  postTagmanagerV2ParentContainers: oc
    .route({
      method: 'POST',
      path: '/tagmanager/v2/{parent}/containers',
      tags: ['accounts'],
      description: 'Creates a Container.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
        features: ContainerFeaturesSchema.exactOptional(),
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
    .output(ContainerSchema),
  getTagmanagerV2ParentDestinations: oc
    .route({
      method: 'GET',
      path: '/tagmanager/v2/{parent}/destinations',
      tags: ['accounts'],
      description: 'Lists all Destinations linked to a GTM Container.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(ListDestinationsResponseSchema),
  postTagmanagerV2ParentDestinationsLink: oc
    .route({
      method: 'POST',
      path: '/tagmanager/v2/{parent}/destinations:link',
      tags: ['accounts'],
      description:
        'Adds a Destination to this Container and removes it from the Container to which it is currently linked.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        allowUserPermissionFeatureUpdate: z.stringbool().exactOptional(),
        destinationId: z.string().exactOptional(),
      }),
    )
    .output(DestinationSchema),
  getTagmanagerV2ParentEnvironments: oc
    .route({
      method: 'GET',
      path: '/tagmanager/v2/{parent}/environments',
      tags: ['accounts'],
      description: 'Lists all GTM Environments of a GTM Container.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListEnvironmentsResponseSchema),
  postTagmanagerV2ParentEnvironments: oc
    .route({
      method: 'POST',
      path: '/tagmanager/v2/{parent}/environments',
      tags: ['accounts'],
      description: 'Creates a GTM Environment.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
    .output(EnvironmentSchema),
  getTagmanagerV2ParentFolders: oc
    .route({
      method: 'GET',
      path: '/tagmanager/v2/{parent}/folders',
      tags: ['accounts'],
      description: 'Lists all GTM Folders of a Container.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListFoldersResponseSchema),
  postTagmanagerV2ParentFolders: oc
    .route({
      method: 'POST',
      path: '/tagmanager/v2/{parent}/folders',
      tags: ['accounts'],
      description: 'Creates a GTM Folder.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
    .output(FolderSchema),
  getTagmanagerV2ParentGtagConfig: oc
    .route({
      method: 'GET',
      path: '/tagmanager/v2/{parent}/gtag_config',
      tags: ['accounts'],
      description: 'Lists all Google tag configs in a Container.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListGtagConfigResponseSchema),
  postTagmanagerV2ParentGtagConfig: oc
    .route({
      method: 'POST',
      path: '/tagmanager/v2/{parent}/gtag_config',
      tags: ['accounts'],
      description: 'Creates a Google tag config.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
    .output(GtagConfigSchema),
  getTagmanagerV2ParentTags: oc
    .route({
      method: 'GET',
      path: '/tagmanager/v2/{parent}/tags',
      tags: ['accounts'],
      description: 'Lists all GTM Tags of a Container.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListTagsResponseSchema),
  postTagmanagerV2ParentTags: oc
    .route({
      method: 'POST',
      path: '/tagmanager/v2/{parent}/tags',
      tags: ['accounts'],
      description: 'Creates a GTM Tag.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
        consentSettings: TagConsentSettingSchema.exactOptional(),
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
        monitoringMetadata: ParameterSchema.exactOptional(),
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
        priority: ParameterSchema.exactOptional(),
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
    .output(TagSchema),
  getTagmanagerV2ParentTemplates: oc
    .route({
      method: 'GET',
      path: '/tagmanager/v2/{parent}/templates',
      tags: ['accounts'],
      description: 'Lists all GTM Templates of a GTM container workspace.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListTemplatesResponseSchema),
  postTagmanagerV2ParentTemplates: oc
    .route({
      method: 'POST',
      path: '/tagmanager/v2/{parent}/templates',
      tags: ['accounts'],
      description: 'Creates a GTM Custom Template.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z.string().meta({ description: 'GTM Account ID.' }).exactOptional(),
        containerId: z.string().meta({ description: 'GTM Container ID.' }).exactOptional(),
        fingerprint: z
          .string()
          .meta({
            description:
              'The fingerprint of the GTM Custom Template as computed at storage time. This value is recomputed whenever the template is modified.',
          })
          .exactOptional(),
        galleryReference: GalleryReferenceSchema.exactOptional(),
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
    .output(CustomTemplateSchema),
  getTagmanagerV2ParentTriggers: oc
    .route({
      method: 'GET',
      path: '/tagmanager/v2/{parent}/triggers',
      tags: ['accounts'],
      description: 'Lists all GTM Triggers of a Container.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListTriggersResponseSchema),
  postTagmanagerV2ParentTriggers: oc
    .route({
      method: 'POST',
      path: '/tagmanager/v2/{parent}/triggers',
      tags: ['accounts'],
      description: 'Creates a GTM Trigger.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z.string().meta({ description: 'GTM Account ID.' }).exactOptional(),
        autoEventFilter: z
          .array(ConditionSchema)
          .meta({
            description:
              'Used in the case of auto event tracking. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
          })
          .exactOptional(),
        checkValidation: ParameterSchema.exactOptional(),
        containerId: z.string().meta({ description: 'GTM Container ID.' }).exactOptional(),
        continuousTimeMinMilliseconds: ParameterSchema.exactOptional(),
        customEventFilter: z
          .array(ConditionSchema)
          .meta({
            description:
              'Used in the case of custom event, which is fired iff all Conditions are true. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
          })
          .exactOptional(),
        eventName: ParameterSchema.exactOptional(),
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
        horizontalScrollPercentageList: ParameterSchema.exactOptional(),
        interval: ParameterSchema.exactOptional(),
        intervalSeconds: ParameterSchema.exactOptional(),
        limit: ParameterSchema.exactOptional(),
        maxTimerLengthSeconds: ParameterSchema.exactOptional(),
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
        selector: ParameterSchema.exactOptional(),
        tagManagerUrl: z
          .string()
          .meta({ description: 'Auto generated link to the tag manager UI' })
          .exactOptional(),
        totalTimeMinMilliseconds: ParameterSchema.exactOptional(),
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
        uniqueTriggerId: ParameterSchema.exactOptional(),
        verticalScrollPercentageList: ParameterSchema.exactOptional(),
        visibilitySelector: ParameterSchema.exactOptional(),
        visiblePercentageMax: ParameterSchema.exactOptional(),
        visiblePercentageMin: ParameterSchema.exactOptional(),
        waitForTags: ParameterSchema.exactOptional(),
        waitForTagsTimeout: ParameterSchema.exactOptional(),
        workspaceId: z.string().meta({ description: 'GTM Workspace ID.' }).exactOptional(),
      }),
    )
    .output(TriggerSchema),
  getTagmanagerV2ParentUserPermissions: oc
    .route({
      method: 'GET',
      path: '/tagmanager/v2/{parent}/user_permissions',
      tags: ['accounts'],
      description:
        'List all users that have access to the account along with Account and Container user access granted to each of them.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListUserPermissionsResponseSchema),
  postTagmanagerV2ParentUserPermissions: oc
    .route({
      method: 'POST',
      path: '/tagmanager/v2/{parent}/user_permissions',
      tags: ['accounts'],
      description: "Creates a user's Account & Container access.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountAccess: AccountAccessSchema.exactOptional(),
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
    .output(UserPermissionSchema),
  getTagmanagerV2ParentVariables: oc
    .route({
      method: 'GET',
      path: '/tagmanager/v2/{parent}/variables',
      tags: ['accounts'],
      description: 'Lists all GTM Variables of a Container.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListVariablesResponseSchema),
  postTagmanagerV2ParentVariables: oc
    .route({
      method: 'POST',
      path: '/tagmanager/v2/{parent}/variables',
      tags: ['accounts'],
      description: 'Creates a GTM Variable.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
        formatValue: VariableFormatValueSchema.exactOptional(),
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
    .output(VariableSchema),
  getTagmanagerV2ParentVersionHeaders: oc
    .route({
      method: 'GET',
      path: '/tagmanager/v2/{parent}/version_headers',
      tags: ['accounts'],
      description: 'Lists all Container Versions of a GTM Container.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        includeDeleted: z.stringbool().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListContainerVersionsResponseSchema),
  getTagmanagerV2ParentVersionHeadersLatest: oc
    .route({
      method: 'GET',
      path: '/tagmanager/v2/{parent}/version_headers:latest',
      tags: ['accounts'],
      description: 'Gets the latest container version header',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(ContainerVersionHeaderSchema),
  getTagmanagerV2ParentVersionsLive: oc
    .route({
      method: 'GET',
      path: '/tagmanager/v2/{parent}/versions:live',
      tags: ['accounts'],
      description: 'Gets the live (i.e. published) container version',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(ContainerVersionSchema),
  getTagmanagerV2ParentWorkspaces: oc
    .route({
      method: 'GET',
      path: '/tagmanager/v2/{parent}/workspaces',
      tags: ['accounts'],
      description: 'Lists all Workspaces that belong to a GTM Container.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListWorkspacesResponseSchema),
  postTagmanagerV2ParentWorkspaces: oc
    .route({
      method: 'POST',
      path: '/tagmanager/v2/{parent}/workspaces',
      tags: ['accounts'],
      description: 'Creates a Workspace.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
    .output(WorkspaceSchema),
  getTagmanagerV2ParentZones: oc
    .route({
      method: 'GET',
      path: '/tagmanager/v2/{parent}/zones',
      tags: ['accounts'],
      description: 'Lists all GTM Zones of a GTM container workspace.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListZonesResponseSchema),
  postTagmanagerV2ParentZones: oc
    .route({
      method: 'POST',
      path: '/tagmanager/v2/{parent}/zones',
      tags: ['accounts'],
      description: 'Creates a GTM Zone.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        accountId: z.string().meta({ description: 'GTM Account ID.' }).exactOptional(),
        boundary: ZoneBoundarySchema.exactOptional(),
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
        typeRestriction: ZoneTypeRestrictionSchema.exactOptional(),
        workspaceId: z.string().meta({ description: 'GTM Workspace ID.' }).exactOptional(),
        zoneId: z
          .string()
          .meta({ description: 'The Zone ID uniquely identifies the GTM Zone.' })
          .exactOptional(),
      }),
    )
    .output(ZoneSchema),
  getTagmanagerV2Path: oc
    .route({
      method: 'GET',
      path: '/tagmanager/v2/{path}',
      tags: ['accounts'],
      description: "Gets a user's Account & Container access.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        path: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        containerVersionId: z.string().exactOptional(),
      }),
    )
    .output(UserPermissionSchema),
  putTagmanagerV2Path: oc
    .route({
      method: 'PUT',
      path: '/tagmanager/v2/{path}',
      tags: ['accounts'],
      description: "Updates a user's Account & Container access.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        path: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        fingerprint: z.string().exactOptional(),
        accountAccess: AccountAccessSchema.exactOptional(),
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
    .output(UserPermissionSchema),
  deleteTagmanagerV2Path: oc
    .route({
      method: 'DELETE',
      path: '/tagmanager/v2/{path}',
      tags: ['accounts'],
      description:
        'Removes a user from the account, revoking access to it and all of its containers.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        path: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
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
            ),
          )
          .exactOptional(),
      }),
    ),
  postTagmanagerV2PathBuiltInVariablesRevert: oc
    .route({
      method: 'POST',
      path: '/tagmanager/v2/{path}/built_in_variables:revert',
      tags: ['accounts'],
      description: 'Reverts changes to a GTM Built-In Variables in a GTM Workspace.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        path: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
    .output(RevertBuiltInVariableResponseSchema),
  getTagmanagerV2PathStatus: oc
    .route({
      method: 'GET',
      path: '/tagmanager/v2/{path}/status',
      tags: ['accounts'],
      description: 'Finds conflicting and modified entities in the workspace.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        path: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(GetWorkspaceStatusResponseSchema),
  postTagmanagerV2PathCombine: oc
    .route({
      method: 'POST',
      path: '/tagmanager/v2/{path}:combine',
      tags: ['accounts'],
      description: 'Combines Containers.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        path: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        allowUserPermissionFeatureUpdate: z.stringbool().exactOptional(),
        containerId: z.string().exactOptional(),
        settingSource: z.enum(['settingSourceUnspecified', 'current', 'other']).exactOptional(),
      }),
    )
    .output(ContainerSchema),
  postTagmanagerV2PathCreateVersion: oc
    .route({
      method: 'POST',
      path: '/tagmanager/v2/{path}:create_version',
      tags: ['accounts'],
      description:
        'Creates a Container Version from the entities present in the workspace, deletes the workspace, and sets the base container version to the newly created version.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        path: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
    .output(CreateContainerVersionResponseSchema),
  postTagmanagerV2PathEntities: oc
    .route({
      method: 'POST',
      path: '/tagmanager/v2/{path}:entities',
      tags: ['accounts'],
      description: 'List all entities in a GTM Folder.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        path: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(FolderEntitiesSchema),
  postTagmanagerV2PathMoveEntitiesToFolder: oc
    .route({
      method: 'POST',
      path: '/tagmanager/v2/{path}:move_entities_to_folder',
      tags: ['accounts'],
      description: 'Moves entities to a GTM Folder.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        path: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        tagId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        triggerId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        variableId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
    ),
  postTagmanagerV2PathMoveTagId: oc
    .route({
      method: 'POST',
      path: '/tagmanager/v2/{path}:move_tag_id',
      tags: ['accounts'],
      description: 'Move Tag ID out of a Container.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        path: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        allowUserPermissionFeatureUpdate: z.stringbool().exactOptional(),
        copySettings: z.stringbool().exactOptional(),
        copyTermsOfService: z.stringbool().exactOptional(),
        copyUsers: z.stringbool().exactOptional(),
        tagId: z.string().exactOptional(),
        tagName: z.string().exactOptional(),
      }),
    )
    .output(ContainerSchema),
  postTagmanagerV2PathPublish: oc
    .route({
      method: 'POST',
      path: '/tagmanager/v2/{path}:publish',
      tags: ['accounts'],
      description: 'Publishes a Container Version.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        path: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        fingerprint: z.string().exactOptional(),
      }),
    )
    .output(PublishContainerVersionResponseSchema),
  postTagmanagerV2PathQuickPreview: oc
    .route({
      method: 'POST',
      path: '/tagmanager/v2/{path}:quick_preview',
      tags: ['accounts'],
      description:
        'Quick previews a workspace by creating a fake container version from all entities in the provided workspace.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        path: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(QuickPreviewResponseSchema),
  postTagmanagerV2PathReauthorize: oc
    .route({
      method: 'POST',
      path: '/tagmanager/v2/{path}:reauthorize',
      tags: ['accounts'],
      description: 'Re-generates the authorization code for a GTM Environment.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        path: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
    .output(EnvironmentSchema),
  postTagmanagerV2PathResolveConflict: oc
    .route({
      method: 'POST',
      path: '/tagmanager/v2/{path}:resolve_conflict',
      tags: ['accounts'],
      description:
        'Resolves a merge conflict for a workspace entity by updating it to the resolved entity passed in the request.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        path: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        fingerprint: z.string().exactOptional(),
        changeStatus: z
          .enum(['changeStatusUnspecified', 'none', 'added', 'deleted', 'updated'])
          .meta({ description: 'Represents how the entity has been changed in the workspace.' })
          .exactOptional(),
        client: ClientSchema.exactOptional(),
        folder: FolderSchema.exactOptional(),
        tag: TagSchema.exactOptional(),
        trigger: TriggerSchema.exactOptional(),
        variable: VariableSchema.exactOptional(),
      }),
    ),
  postTagmanagerV2PathRevert: oc
    .route({
      method: 'POST',
      path: '/tagmanager/v2/{path}:revert',
      tags: ['accounts'],
      description: 'Reverts changes to a GTM Zone in a GTM Workspace.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        path: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        fingerprint: z.string().exactOptional(),
      }),
    )
    .output(RevertZoneResponseSchema),
  postTagmanagerV2PathSetLatest: oc
    .route({
      method: 'POST',
      path: '/tagmanager/v2/{path}:set_latest',
      tags: ['accounts'],
      description:
        'Sets the latest version used for synchronization of workspaces when detecting conflicts and errors.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        path: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(ContainerVersionSchema),
  getTagmanagerV2PathSnippet: oc
    .route({
      method: 'GET',
      path: '/tagmanager/v2/{path}:snippet',
      tags: ['accounts'],
      description: 'Gets the tagging snippet for a Container.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        path: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(GetContainerSnippetResponseSchema),
  postTagmanagerV2PathSync: oc
    .route({
      method: 'POST',
      path: '/tagmanager/v2/{path}:sync',
      tags: ['accounts'],
      description:
        'Syncs a workspace to the latest container version by updating all unmodified workspace entities and displaying conflicts for modified entities.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        path: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(SyncWorkspaceResponseSchema),
  postTagmanagerV2PathUndelete: oc
    .route({
      method: 'POST',
      path: '/tagmanager/v2/{path}:undelete',
      tags: ['accounts'],
      description: 'Undeletes a Container Version.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        path: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(ContainerVersionSchema),
}
