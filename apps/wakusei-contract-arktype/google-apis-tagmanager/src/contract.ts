import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'includeGoogleTags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pageToken?': type('string'),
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
      type({
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'destinationId?': type('string'),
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
      type({
        parent: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'pageToken?': type('string'),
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
      type({
        parent: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'type?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          ).array(),
        ),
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
      type({
        parent: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'pageToken?': type('string'),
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
      type({
        parent: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'accountId?': type('string').describe('GTM Account ID.'),
        'clientId?': type('string').describe('The Client ID uniquely identifies the GTM client.'),
        'containerId?': type('string').describe('GTM Container ID.'),
        'fingerprint?': type('string').describe(
          'The fingerprint of the GTM Client as computed at storage time. This value is recomputed whenever the client is modified.',
        ),
        'name?': type('string').describe(
          'Client display name. @mutable tagmanager.accounts.containers.workspaces.clients.create @mutable tagmanager.accounts.containers.workspaces.clients.update',
        ),
        'notes?': type('string').describe(
          'User notes on how to apply this tag in the container. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
        ),
        'parameter?': type(ParameterSchema)
          .array()
          .describe(
            "The client's parameters. @mutable tagmanager.accounts.containers.workspaces.clients.create @mutable tagmanager.accounts.containers.workspaces.clients.update",
          ),
        'parentFolderId?': type('string').describe('Parent folder id.'),
        'path?': type('string').describe("GTM client's API relative path."),
        'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Priority determines relative firing order. @mutable tagmanager.accounts.containers.workspaces.clients.create @mutable tagmanager.accounts.containers.workspaces.clients.update',
        ),
        'tagManagerUrl?': type('string').describe('Auto generated link to the tag manager UI'),
        'type?': type('string').describe(
          'Client type. @mutable tagmanager.accounts.containers.workspaces.clients.create @mutable tagmanager.accounts.containers.workspaces.clients.update',
        ),
        'workspaceId?': type('string').describe('GTM Workspace ID.'),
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
      type({
        parent: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'pageToken?': type('string'),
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
      type({
        parent: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'accountId?': type('string').describe('GTM Account ID.'),
        'containerId?': type('string').describe(
          'The Container ID uniquely identifies the GTM Container.',
        ),
        'domainName?': type('string[]').describe(
          'List of domain names associated with the Container. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
        ),
        'features?': ContainerFeaturesSchema,
        'fingerprint?': type('string').describe(
          'The fingerprint of the GTM Container as computed at storage time. This value is recomputed whenever the account is modified.',
        ),
        'name?': type('string').describe(
          'Container display name. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
        ),
        'notes?': type('string').describe(
          'Container Notes. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
        ),
        'path?': type('string').describe("GTM Container's API relative path."),
        'publicId?': type('string').describe('Container Public ID.'),
        'tagIds?': type('string[]').describe('All Tag IDs that refer to this Container.'),
        'tagManagerUrl?': type('string').describe('Auto generated link to the tag manager UI'),
        'taggingServerUrls?': type('string[]').describe(
          'List of server-side container URLs for the Container. If multiple URLs are provided, all URL paths must match. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
        ),
        'usageContext?': type(
          "'usageContextUnspecified' | 'web' | 'android' | 'ios' | 'androidSdk5' | 'iosSdk5' | 'amp' | 'server'",
        )
          .array()
          .describe(
            'List of Usage Contexts for the Container. Valid values include: web, android, or ios. @mutable tagmanager.accounts.containers.create @mutable tagmanager.accounts.containers.update',
          ),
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
      type({
        parent: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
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
      type({
        parent: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'allowUserPermissionFeatureUpdate?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'destinationId?': type('string'),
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
      type({
        parent: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'pageToken?': type('string'),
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
      type({
        parent: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'accountId?': type('string').describe('GTM Account ID.'),
        'authorizationCode?': type('string').describe('The environment authorization code.'),
        'authorizationTimestamp?': type('string').describe(
          'The last update time-stamp for the authorization code.',
        ),
        'containerId?': type('string').describe('GTM Container ID.'),
        'containerVersionId?': type('string').describe('Represents a link to a container version.'),
        'description?': type('string').describe(
          'The environment description. Can be set or changed only on USER type environments. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
        ),
        'enableDebug?': type('boolean').describe(
          'Whether or not to enable debug by default for the environment. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
        ),
        'environmentId?': type('string').describe(
          'GTM Environment ID uniquely identifies the GTM Environment.',
        ),
        'fingerprint?': type('string').describe(
          'The fingerprint of the GTM environment as computed at storage time. This value is recomputed whenever the environment is modified.',
        ),
        'name?': type('string').describe(
          'The environment display name. Can be set or changed only on USER type environments. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
        ),
        'path?': type('string').describe("GTM Environment's API relative path."),
        'tagManagerUrl?': type('string').describe('Auto generated link to the tag manager UI'),
        'type?': type("'user' | 'live' | 'latest' | 'workspace'").describe(
          'The type of this environment.',
        ),
        'url?': type('string').describe(
          'Default preview page url for the environment. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
        ),
        'workspaceId?': type('string').describe(
          'Represents a link to a quick preview of a workspace.',
        ),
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
      type({
        parent: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'pageToken?': type('string'),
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
      type({
        parent: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'accountId?': type('string').describe('GTM Account ID.'),
        'containerId?': type('string').describe('GTM Container ID.'),
        'fingerprint?': type('string').describe(
          'The fingerprint of the GTM Folder as computed at storage time. This value is recomputed whenever the folder is modified.',
        ),
        'folderId?': type('string').describe('The Folder ID uniquely identifies the GTM Folder.'),
        'name?': type('string').describe(
          'Folder display name. @mutable tagmanager.accounts.containers.workspaces.folders.create @mutable tagmanager.accounts.containers.workspaces.folders.update',
        ),
        'notes?': type('string').describe(
          'User notes on how to apply this folder in the container. @mutable tagmanager.accounts.containers.workspaces.folders.create @mutable tagmanager.accounts.containers.workspaces.folders.update',
        ),
        'path?': type('string').describe("GTM Folder's API relative path."),
        'tagManagerUrl?': type('string').describe('Auto generated link to the tag manager UI'),
        'workspaceId?': type('string').describe('GTM Workspace ID.'),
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
      type({
        parent: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'pageToken?': type('string'),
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
      type({
        parent: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'accountId?': type('string').describe('Google tag account ID.'),
        'containerId?': type('string').describe('Google tag container ID.'),
        'fingerprint?': type('string').describe(
          'The fingerprint of the Google tag config as computed at storage time. This value is recomputed whenever the config is modified.',
        ),
        'gtagConfigId?': type('string').describe(
          'The ID uniquely identifies the Google tag config.',
        ),
        'parameter?': type(ParameterSchema)
          .array()
          .describe(
            "The Google tag config's parameters. @mutable tagmanager.accounts.containers.workspaces.gtag_config.create @mutable tagmanager.accounts.containers.workspaces.gtag_config.update",
          ),
        'path?': type('string').describe("Google tag config's API relative path."),
        'tagManagerUrl?': type('string').describe('Auto generated link to the tag manager UI'),
        'type?': type('string').describe(
          'Google tag config type. @required tagmanager.accounts.containers.workspaces.gtag_config.create @required tagmanager.accounts.containers.workspaces.gtag_config.update @mutable tagmanager.accounts.containers.workspaces.gtag_config.create @mutable tagmanager.accounts.containers.workspaces.gtag_config.update',
        ),
        'workspaceId?': type('string').describe(
          'Google tag workspace ID. Only used by GTM containers. Set to 0 otherwise.',
        ),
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
      type({
        parent: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'pageToken?': type('string'),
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
      type({
        parent: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'accountId?': type('string').describe('GTM Account ID.'),
        'blockingRuleId?': type('string[]').describe(
          'Blocking rule IDs. If any of the listed rules evaluate to true, the tag will not fire. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
        ),
        'blockingTriggerId?': type('string[]').describe(
          'Blocking trigger IDs. If any of the listed triggers evaluate to true, the tag will not fire. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
        ),
        'consentSettings?': TagConsentSettingSchema,
        'containerId?': type('string').describe('GTM Container ID.'),
        'fingerprint?': type('string').describe(
          'The fingerprint of the GTM Tag as computed at storage time. This value is recomputed whenever the tag is modified.',
        ),
        'firingRuleId?': type('string[]').describe(
          'Firing rule IDs. A tag will fire when any of the listed rules are true and all of its blockingRuleIds (if any specified) are false. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
        ),
        'firingTriggerId?': type('string[]').describe(
          'Firing trigger IDs. A tag will fire when any of the listed triggers are true and all of its blockingTriggerIds (if any specified) are false. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
        ),
        'liveOnly?': type('boolean').describe(
          'If set to true, this tag will only fire in the live environment (e.g. not in preview or debug mode). @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
        ),
        'monitoringMetadata?': ParameterSchema,
        'monitoringMetadataTagNameKey?': type('string').describe(
          'If non-empty, then the tag display name will be included in the monitoring metadata map using the key specified. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
        ),
        'name?': type('string').describe(
          'Tag display name. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
        ),
        'notes?': type('string').describe(
          'User notes on how to apply this tag in the container. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
        ),
        'parameter?': type(ParameterSchema)
          .array()
          .describe(
            "The tag's parameters. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update",
          ),
        'parentFolderId?': type('string').describe('Parent folder id.'),
        'path?': type('string').describe("GTM Tag's API relative path."),
        'paused?': type('boolean').describe(
          'Indicates whether the tag is paused, which prevents the tag from firing. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
        ),
        'priority?': ParameterSchema,
        'scheduleEndMs?': type('string').describe(
          'The end timestamp in milliseconds to schedule a tag. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
        ),
        'scheduleStartMs?': type('string').describe(
          'The start timestamp in milliseconds to schedule a tag. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
        ),
        'setupTag?': type(SetupTagSchema)
          .array()
          .describe('The list of setup tags. Currently we only allow one.'),
        'tagFiringOption?': type(
          "'tagFiringOptionUnspecified' | 'unlimited' | 'oncePerEvent' | 'oncePerLoad'",
        ).describe('Option to fire this tag.'),
        'tagId?': type('string').describe('The Tag ID uniquely identifies the GTM Tag.'),
        'tagManagerUrl?': type('string').describe('Auto generated link to the tag manager UI'),
        'teardownTag?': type(TeardownTagSchema)
          .array()
          .describe('The list of teardown tags. Currently we only allow one.'),
        'type?': type('string').describe(
          'GTM Tag Type. @mutable tagmanager.accounts.containers.workspaces.tags.create @mutable tagmanager.accounts.containers.workspaces.tags.update',
        ),
        'workspaceId?': type('string').describe('GTM Workspace ID.'),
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
      type({
        parent: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'pageToken?': type('string'),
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
      type({
        parent: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'accountId?': type('string').describe('GTM Account ID.'),
        'containerId?': type('string').describe('GTM Container ID.'),
        'fingerprint?': type('string').describe(
          'The fingerprint of the GTM Custom Template as computed at storage time. This value is recomputed whenever the template is modified.',
        ),
        'galleryReference?': GalleryReferenceSchema,
        'name?': type('string').describe('Custom Template display name.'),
        'path?': type('string').describe("GTM Custom Template's API relative path."),
        'tagManagerUrl?': type('string').describe('Auto generated link to the tag manager UI'),
        'templateData?': type('string').describe('The custom template in text format.'),
        'templateId?': type('string').describe(
          'The Custom Template ID uniquely identifies the GTM custom template.',
        ),
        'workspaceId?': type('string').describe('GTM Workspace ID.'),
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
      type({
        parent: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'pageToken?': type('string'),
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
      type({
        parent: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'accountId?': type('string').describe('GTM Account ID.'),
        'autoEventFilter?': type(ConditionSchema)
          .array()
          .describe(
            'Used in the case of auto event tracking. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
          ),
        'checkValidation?': ParameterSchema,
        'containerId?': type('string').describe('GTM Container ID.'),
        'continuousTimeMinMilliseconds?': ParameterSchema,
        'customEventFilter?': type(ConditionSchema)
          .array()
          .describe(
            'Used in the case of custom event, which is fired iff all Conditions are true. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
          ),
        'eventName?': ParameterSchema,
        'filter?': type(ConditionSchema)
          .array()
          .describe(
            'The trigger will only fire iff all Conditions are true. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
          ),
        'fingerprint?': type('string').describe(
          'The fingerprint of the GTM Trigger as computed at storage time. This value is recomputed whenever the trigger is modified.',
        ),
        'horizontalScrollPercentageList?': ParameterSchema,
        'interval?': ParameterSchema,
        'intervalSeconds?': ParameterSchema,
        'limit?': ParameterSchema,
        'maxTimerLengthSeconds?': ParameterSchema,
        'name?': type('string').describe(
          'Trigger display name. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
        ),
        'notes?': type('string').describe(
          'User notes on how to apply this trigger in the container. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
        ),
        'parameter?': type(ParameterSchema)
          .array()
          .describe(
            'Additional parameters. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
          ),
        'parentFolderId?': type('string').describe('Parent folder id.'),
        'path?': type('string').describe("GTM Trigger's API relative path."),
        'selector?': ParameterSchema,
        'tagManagerUrl?': type('string').describe('Auto generated link to the tag manager UI'),
        'totalTimeMinMilliseconds?': ParameterSchema,
        'triggerId?': type('string').describe(
          'The Trigger ID uniquely identifies the GTM Trigger.',
        ),
        'type?': type
          .enumerated(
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
          )
          .describe(
            'Defines the data layer event that causes this trigger. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
          ),
        'uniqueTriggerId?': ParameterSchema,
        'verticalScrollPercentageList?': ParameterSchema,
        'visibilitySelector?': ParameterSchema,
        'visiblePercentageMax?': ParameterSchema,
        'visiblePercentageMin?': ParameterSchema,
        'waitForTags?': ParameterSchema,
        'waitForTagsTimeout?': ParameterSchema,
        'workspaceId?': type('string').describe('GTM Workspace ID.'),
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
      type({
        parent: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'pageToken?': type('string'),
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
      type({
        parent: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'accountAccess?': AccountAccessSchema,
        'accountId?': type('string').describe(
          'The Account ID uniquely identifies the GTM Account.',
        ),
        'containerAccess?': type(ContainerAccessSchema)
          .array()
          .describe(
            'GTM Container access permissions. @mutable tagmanager.accounts.permissions.create @mutable tagmanager.accounts.permissions.update',
          ),
        'emailAddress?': type('string').describe(
          "User's email address. @mutable tagmanager.accounts.permissions.create",
        ),
        'path?': type('string').describe("GTM UserPermission's API relative path."),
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
      type({
        parent: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'pageToken?': type('string'),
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
      type({
        parent: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'accountId?': type('string').describe('GTM Account ID.'),
        'containerId?': type('string').describe('GTM Container ID.'),
        'disablingTriggerId?': type('string[]').describe(
          'For mobile containers only: A list of trigger IDs for disabling conditional variables; the variable is enabled if one of the enabling trigger is true while all the disabling trigger are false. Treated as an unordered set. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
        ),
        'enablingTriggerId?': type('string[]').describe(
          'For mobile containers only: A list of trigger IDs for enabling conditional variables; the variable is enabled if one of the enabling triggers is true while all the disabling triggers are false. Treated as an unordered set. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
        ),
        'fingerprint?': type('string').describe(
          'The fingerprint of the GTM Variable as computed at storage time. This value is recomputed whenever the variable is modified.',
        ),
        'formatValue?': VariableFormatValueSchema,
        'name?': type('string').describe(
          'Variable display name. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
        ),
        'notes?': type('string').describe(
          'User notes on how to apply this variable in the container. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
        ),
        'parameter?': type(ParameterSchema)
          .array()
          .describe(
            "The variable's parameters. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update",
          ),
        'parentFolderId?': type('string').describe('Parent folder id.'),
        'path?': type('string').describe("GTM Variable's API relative path."),
        'scheduleEndMs?': type('string').describe(
          'The end timestamp in milliseconds to schedule a variable. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
        ),
        'scheduleStartMs?': type('string').describe(
          'The start timestamp in milliseconds to schedule a variable. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
        ),
        'tagManagerUrl?': type('string').describe('Auto generated link to the tag manager UI'),
        'type?': type('string').describe(
          'GTM Variable Type. @mutable tagmanager.accounts.containers.workspaces.variables.create @mutable tagmanager.accounts.containers.workspaces.variables.update',
        ),
        'variableId?': type('string').describe(
          'The Variable ID uniquely identifies the GTM Variable.',
        ),
        'workspaceId?': type('string').describe('GTM Workspace ID.'),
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
      type({
        parent: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pageToken?': type('string'),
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
      type({
        parent: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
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
      type({
        parent: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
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
      type({
        parent: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'pageToken?': type('string'),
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
      type({
        parent: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'accountId?': type('string').describe('GTM Account ID.'),
        'containerId?': type('string').describe('GTM Container ID.'),
        'description?': type('string').describe(
          'Workspace description. @mutable tagmanager.accounts.containers.workspaces.create @mutable tagmanager.accounts.containers.workspaces.update',
        ),
        'fingerprint?': type('string').describe(
          'The fingerprint of the GTM Workspace as computed at storage time. This value is recomputed whenever the workspace is modified.',
        ),
        'name?': type('string').describe(
          'Workspace display name. @mutable tagmanager.accounts.containers.workspaces.create @mutable tagmanager.accounts.containers.workspaces.update',
        ),
        'path?': type('string').describe("GTM Workspace's API relative path."),
        'tagManagerUrl?': type('string').describe('Auto generated link to the tag manager UI'),
        'workspaceId?': type('string').describe(
          'The Workspace ID uniquely identifies the GTM Workspace.',
        ),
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
      type({
        parent: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'pageToken?': type('string'),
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
      type({
        parent: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'accountId?': type('string').describe('GTM Account ID.'),
        'boundary?': ZoneBoundarySchema,
        'childContainer?': type(ZoneChildContainerSchema)
          .array()
          .describe('Containers that are children of this Zone.'),
        'containerId?': type('string').describe('GTM Container ID.'),
        'fingerprint?': type('string').describe(
          'The fingerprint of the GTM Zone as computed at storage time. This value is recomputed whenever the zone is modified.',
        ),
        'name?': type('string').describe('Zone display name.'),
        'notes?': type('string').describe('User notes on how to apply this zone in the container.'),
        'path?': type('string').describe("GTM Zone's API relative path."),
        'tagManagerUrl?': type('string').describe('Auto generated link to the tag manager UI'),
        'typeRestriction?': ZoneTypeRestrictionSchema,
        'workspaceId?': type('string').describe('GTM Workspace ID.'),
        'zoneId?': type('string').describe('The Zone ID uniquely identifies the GTM Zone.'),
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
      type({
        path: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'containerVersionId?': type('string'),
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
      type({
        path: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'fingerprint?': type('string'),
        'accountAccess?': AccountAccessSchema,
        'accountId?': type('string').describe(
          'The Account ID uniquely identifies the GTM Account.',
        ),
        'containerAccess?': type(ContainerAccessSchema)
          .array()
          .describe(
            'GTM Container access permissions. @mutable tagmanager.accounts.permissions.create @mutable tagmanager.accounts.permissions.update',
          ),
        'emailAddress?': type('string').describe(
          "User's email address. @mutable tagmanager.accounts.permissions.create",
        ),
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
      type({
        path: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'type?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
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
            ),
          ).array(),
        ),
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
      type({
        path: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'type?': type.enumerated(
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
        ),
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
      type({
        path: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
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
      type({
        path: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'allowUserPermissionFeatureUpdate?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'containerId?': type('string'),
        'settingSource?': type("'settingSourceUnspecified' | 'current' | 'other'"),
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
      type({
        path: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'name?': type('string').describe('The name of the container version to be created.'),
        'notes?': type('string').describe('The notes of the container version to be created.'),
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
      type({
        path: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'pageToken?': type('string'),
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
      type({
        path: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'tagId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'triggerId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'variableId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'accountId?': type('string').describe('GTM Account ID.'),
        'containerId?': type('string').describe('GTM Container ID.'),
        'fingerprint?': type('string').describe(
          'The fingerprint of the GTM Folder as computed at storage time. This value is recomputed whenever the folder is modified.',
        ),
        'folderId?': type('string').describe('The Folder ID uniquely identifies the GTM Folder.'),
        'name?': type('string').describe(
          'Folder display name. @mutable tagmanager.accounts.containers.workspaces.folders.create @mutable tagmanager.accounts.containers.workspaces.folders.update',
        ),
        'notes?': type('string').describe(
          'User notes on how to apply this folder in the container. @mutable tagmanager.accounts.containers.workspaces.folders.create @mutable tagmanager.accounts.containers.workspaces.folders.update',
        ),
        'tagManagerUrl?': type('string').describe('Auto generated link to the tag manager UI'),
        'workspaceId?': type('string').describe('GTM Workspace ID.'),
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
      type({
        path: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'allowUserPermissionFeatureUpdate?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'copySettings?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'copyTermsOfService?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'copyUsers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'tagId?': type('string'),
        'tagName?': type('string'),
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
      type({
        path: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'fingerprint?': type('string'),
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
      type({
        path: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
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
      type({
        path: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'accountId?': type('string').describe('GTM Account ID.'),
        'authorizationCode?': type('string').describe('The environment authorization code.'),
        'authorizationTimestamp?': type('string').describe(
          'The last update time-stamp for the authorization code.',
        ),
        'containerId?': type('string').describe('GTM Container ID.'),
        'containerVersionId?': type('string').describe('Represents a link to a container version.'),
        'description?': type('string').describe(
          'The environment description. Can be set or changed only on USER type environments. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
        ),
        'enableDebug?': type('boolean').describe(
          'Whether or not to enable debug by default for the environment. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
        ),
        'environmentId?': type('string').describe(
          'GTM Environment ID uniquely identifies the GTM Environment.',
        ),
        'fingerprint?': type('string').describe(
          'The fingerprint of the GTM environment as computed at storage time. This value is recomputed whenever the environment is modified.',
        ),
        'name?': type('string').describe(
          'The environment display name. Can be set or changed only on USER type environments. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
        ),
        'tagManagerUrl?': type('string').describe('Auto generated link to the tag manager UI'),
        'type?': type("'user' | 'live' | 'latest' | 'workspace'").describe(
          'The type of this environment.',
        ),
        'url?': type('string').describe(
          'Default preview page url for the environment. @mutable tagmanager.accounts.containers.environments.create @mutable tagmanager.accounts.containers.environments.update',
        ),
        'workspaceId?': type('string').describe(
          'Represents a link to a quick preview of a workspace.',
        ),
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
      type({
        path: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'fingerprint?': type('string'),
        'changeStatus?': type(
          "'changeStatusUnspecified' | 'none' | 'added' | 'deleted' | 'updated'",
        ).describe('Represents how the entity has been changed in the workspace.'),
        'client?': ClientSchema,
        'folder?': FolderSchema,
        'tag?': TagSchema,
        'trigger?': TriggerSchema,
        'variable?': VariableSchema,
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
      type({
        path: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'fingerprint?': type('string'),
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
      type({
        path: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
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
      type({
        path: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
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
      type({
        path: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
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
      type({
        path: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
      }),
    )
    .output(ContainerVersionSchema),
}
