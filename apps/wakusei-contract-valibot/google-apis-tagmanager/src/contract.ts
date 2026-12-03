import { oc } from '@orpc/contract'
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        includeGoogleTags: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        pageToken: v.optional(v.string()),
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        destinationId: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageToken: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        type: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageToken: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageToken: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
        features: v.optional(ContainerFeaturesSchema),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        allowUserPermissionFeatureUpdate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        destinationId: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageToken: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageToken: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageToken: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageToken: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
        consentSettings: v.optional(TagConsentSettingSchema),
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
        monitoringMetadata: v.optional(ParameterSchema),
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
        priority: v.optional(ParameterSchema),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageToken: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
        galleryReference: v.optional(GalleryReferenceSchema),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageToken: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        accountId: v.optional(v.pipe(v.string(), v.description('GTM Account ID.'))),
        autoEventFilter: v.optional(
          v.pipe(
            v.array(ConditionSchema),
            v.description(
              'Used in the case of auto event tracking. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
            ),
          ),
        ),
        checkValidation: v.optional(ParameterSchema),
        containerId: v.optional(v.pipe(v.string(), v.description('GTM Container ID.'))),
        continuousTimeMinMilliseconds: v.optional(ParameterSchema),
        customEventFilter: v.optional(
          v.pipe(
            v.array(ConditionSchema),
            v.description(
              'Used in the case of custom event, which is fired iff all Conditions are true. @mutable tagmanager.accounts.containers.workspaces.triggers.create @mutable tagmanager.accounts.containers.workspaces.triggers.update',
            ),
          ),
        ),
        eventName: v.optional(ParameterSchema),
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
        horizontalScrollPercentageList: v.optional(ParameterSchema),
        interval: v.optional(ParameterSchema),
        intervalSeconds: v.optional(ParameterSchema),
        limit: v.optional(ParameterSchema),
        maxTimerLengthSeconds: v.optional(ParameterSchema),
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
        selector: v.optional(ParameterSchema),
        tagManagerUrl: v.optional(
          v.pipe(v.string(), v.description('Auto generated link to the tag manager UI')),
        ),
        totalTimeMinMilliseconds: v.optional(ParameterSchema),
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
        uniqueTriggerId: v.optional(ParameterSchema),
        verticalScrollPercentageList: v.optional(ParameterSchema),
        visibilitySelector: v.optional(ParameterSchema),
        visiblePercentageMax: v.optional(ParameterSchema),
        visiblePercentageMin: v.optional(ParameterSchema),
        waitForTags: v.optional(ParameterSchema),
        waitForTagsTimeout: v.optional(ParameterSchema),
        workspaceId: v.optional(v.pipe(v.string(), v.description('GTM Workspace ID.'))),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageToken: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        accountAccess: v.optional(AccountAccessSchema),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageToken: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
        formatValue: v.optional(VariableFormatValueSchema),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        includeDeleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        pageToken: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageToken: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageToken: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        accountId: v.optional(v.pipe(v.string(), v.description('GTM Account ID.'))),
        boundary: v.optional(ZoneBoundarySchema),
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
        typeRestriction: v.optional(ZoneTypeRestrictionSchema),
        workspaceId: v.optional(v.pipe(v.string(), v.description('GTM Workspace ID.'))),
        zoneId: v.optional(
          v.pipe(v.string(), v.description('The Zone ID uniquely identifies the GTM Zone.')),
        ),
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
      v.object({
        path: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        containerVersionId: v.optional(v.string()),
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
      v.object({
        path: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        fingerprint: v.optional(v.string()),
        accountAccess: v.optional(AccountAccessSchema),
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
      v.object({
        path: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        type: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      v.object({
        path: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        path: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        path: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        allowUserPermissionFeatureUpdate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        containerId: v.optional(v.string()),
        settingSource: v.optional(v.picklist(['settingSourceUnspecified', 'current', 'other'])),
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
      v.object({
        path: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.optional(
          v.pipe(v.string(), v.description('The name of the container version to be created.')),
        ),
        notes: v.optional(
          v.pipe(v.string(), v.description('The notes of the container version to be created.')),
        ),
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
      v.object({
        path: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageToken: v.optional(v.string()),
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
      v.object({
        path: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        tagId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        triggerId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        variableId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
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
      v.object({
        path: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        allowUserPermissionFeatureUpdate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        copySettings: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        copyTermsOfService: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        copyUsers: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        tagId: v.optional(v.string()),
        tagName: v.optional(v.string()),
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
      v.object({
        path: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        fingerprint: v.optional(v.string()),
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
      v.object({
        path: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        path: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        path: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        fingerprint: v.optional(v.string()),
        changeStatus: v.optional(
          v.pipe(
            v.picklist(['changeStatusUnspecified', 'none', 'added', 'deleted', 'updated']),
            v.description('Represents how the entity has been changed in the workspace.'),
          ),
        ),
        client: v.optional(ClientSchema),
        folder: v.optional(FolderSchema),
        tag: v.optional(TagSchema),
        trigger: v.optional(TriggerSchema),
        variable: v.optional(VariableSchema),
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
      v.object({
        path: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        fingerprint: v.optional(v.string()),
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
      v.object({
        path: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        path: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        path: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        path: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(ContainerVersionSchema),
}
