import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getApiV1StatisticsList: oc
    .route({
      method: 'GET',
      path: '/api/v1/statistics.list',
      tags: ['Statistics'],
      summary: 'Get Statistics List',
      description:
        'Get statistics about the Rocket.Chat workspace. \n\nPermission required: `view-statistics` \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0   | Removed the `fields` and `query` parameters, retired OAuth provider statistics, and the `allowUnsafeQueryAndFieldsApiParamsEnabled` field. Returns `403` with `errorType: error-forbidden` instead of `400` when refused.       |\n|8.7.0             | Added the `fips` field to statistics records. |        \n|0.51.0            | Added       |',
    })
    .input(
      type({
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': type('unknown'),
      }),
    )
    .output(
      type({
        'statistics?': type(
          type({
            '_id?': 'string',
            'wizard?': type({
              'organizationType?': 'string',
              'industry?': 'string',
              'size?': 'string',
              'country?': 'string',
              'language?': 'string',
              'serverType?': 'string',
              'registerServer?': 'boolean',
            }),
            'uniqueId?': 'string',
            'installedAt?': 'string',
            'deploymentFingerprintHash?': 'string',
            'deploymentFingerprintVerified?': 'boolean',
            'version?': 'string',
            'tag?': 'string',
            'branch?': 'string',
            'totalUsers?': 'number.integer',
            'activeUsers?': 'number.integer',
            'activeGuests?': 'number.integer',
            'nonActiveUsers?': 'number.integer',
            'appUsers?': 'number.integer',
            'onlineUsers?': 'number.integer',
            'awayUsers?': 'number.integer',
            'busyUsers?': 'number.integer',
            'totalConnectedUsers?': 'number.integer',
            'offlineUsers?': 'number.integer',
            'userLanguages?': type({ 'none?': 'number.integer' }),
            'totalRooms?': 'number.integer',
            'totalChannels?': 'number.integer',
            'totalPrivateGroups?': 'number.integer',
            'totalDirect?': 'number.integer',
            'totalLivechat?': 'number.integer',
            'totalDiscussions?': 'number.integer',
            'totalThreads?': 'number.integer',
            'totalLivechatVisitors?': 'number.integer',
            'totalLivechatAgents?': 'number.integer',
            'totalLivechatManagers?': 'number.integer',
            'livechatEnabled?': 'boolean',
            'isDepartmentRemovalEnabled?': 'boolean',
            'omnichannelSources?': type(type({})).array(),
            'totalLivechatRoomsWithDepartment?': 'number.integer',
            'departments?': 'number.integer',
            'totalTriggers?': 'number.integer',
            'archivedDepartments?': 'number.integer',
            'totalCustomFields?': 'number.integer',
            'totalLivechatPublicCustomFields?': 'number.integer',
            'livechatAutomaticForwardingUnansweredChats?': 'boolean',
            'routingAlgorithm?': 'string',
            'onHoldEnabled?': 'string',
            'lastChattedAgentPreferred?': 'string',
            'assignNewConversationsToContactManager?': 'string',
            'visitorAbandonment?': 'string',
            'emailInboxes?': 'number.integer',
            'BusinessHours?': type({ 'total?': 'number.integer', 'strategy?': 'string' }),
            'chatsOnHold?': 'number.integer',
            'uniqueContactsOfLastMonth?': type({
              'contactsCount?': 'number.integer',
              'conversationsCount?': 'number.integer',
              'sources?': type(type({})).array(),
            }),
            'omnichannelContactsBySource?': type({
              'contactsCount?': 'number.integer',
              'conversationsCount?': 'number.integer',
              'sources?': type(type({})).array(),
            }),
            'totalChannelMessages?': 'number.integer',
            'uniqueContactsOfYesterday?': type({
              'contactsCount?': 'number.integer',
              'conversationsCount?': 'number.integer',
              'sources?': type(type({})).array(),
            }),
            'uniqueContactsOfLastWeek?': type({
              'contactsCount?': 'number.integer',
              'conversationsCount?': 'number.integer',
              'sources?': type(type({})).array(),
            }),
            'totalPrivateGroupMessages?': 'number.integer',
            'totalDiscussionsMessages?': 'number.integer',
            'totalDirectMessages?': 'number.integer',
            'totalLivechatMessages?': 'number.integer',
            'totalMessages?': 'number.integer',
            'lastLogin?': 'string',
            'lastMessageSentAt?': 'string',
            'lastSeenSubscription?': 'string',
            'os?': type({
              'type?': 'string',
              'platform?': 'string',
              'arch?': 'string',
              'release?': 'string',
              'uptime?': 'number',
              'loadavg?': 'number[]',
              'totalmem?': 'number.integer',
              'freemem?': 'number.integer',
              'cpus?': type(
                type({
                  'model?': 'string',
                  'speed?': 'number.integer',
                  'times?': type({
                    'user?': 'number.integer',
                    'nice?': 'number.integer',
                    'sys?': 'number.integer',
                    'idle?': 'number.integer',
                    'irq?': 'number.integer',
                  }),
                }),
              ).array(),
            }),
            'process?': type({
              'nodeVersion?': 'string',
              'pid?': 'number.integer',
              'uptime?': 'number',
            }),
            'deploy?': type({ 'method?': 'string', 'platform?': 'string' }),
            'fips?': 'boolean',
            'readReceiptsEnabled?': 'boolean',
            'readReceiptsDetailed?': 'boolean',
            'enterpriseReady?': 'boolean',
            'fileStoreType?': 'string',
            'uploadsTotal?': 'number.integer',
            'uploadsTotalSize?': 'number.integer',
            'migration?': type({
              '_id?': 'string',
              '_updatedAt?': 'string',
              'locked?': 'boolean',
              'version?': 'number.integer',
            }),
            'instanceCount?': 'number.integer',
            'msEnabled?': 'boolean',
            'oplogEnabled?': 'boolean',
            'mongoVersion?': 'string',
            'mongoStorageEngine?': 'string',
            'apps?': type({
              'engineVersion?': 'string',
              'totalInstalled?': 'number.integer',
              'totalActive?': 'number.integer',
              'totalFailed?': 'number.integer',
              'totalPrivateApps?': 'number.integer',
              'totalPrivateAppsEnabled?': 'number.integer',
            }),
            'uniqueUsersOfYesterday?': type({
              'year?': 'number.integer',
              'month?': 'number.integer',
              'day?': 'number.integer',
              'data?': type(type({})).array(),
            }),
            'uniqueDevicesOfYesterday?': type({
              'year?': 'number.integer',
              'month?': 'number.integer',
              'day?': 'number.integer',
              'data?': type(type({})).array(),
            }),
            'uniqueUsersOfLastMonth?': type({
              'year?': 'number.integer',
              'month?': 'number.integer',
              'day?': 'number.integer',
              'data?': type(type({})).array(),
            }),
            'uniqueUsersOfLastWeek?': type({
              'year?': 'number.integer',
              'month?': 'number.integer',
              'day?': 'number.integer',
              'data?': type(type({})).array(),
            }),
            'uniqueOSOfYesterday?': type({
              'year?': 'number.integer',
              'month?': 'number.integer',
              'day?': 'number.integer',
              'data?': type(type({})).array(),
            }),
            'uniqueDevicesOfLastMonth?': type({
              'year?': 'number.integer',
              'month?': 'number.integer',
              'day?': 'number.integer',
              'data?': type(type({})).array(),
            }),
            'uniqueOSOfLastMonth?': type({
              'year?': 'number.integer',
              'month?': 'number.integer',
              'day?': 'number.integer',
              'data?': type(type({})).array(),
            }),
            'uniqueDevicesOfLastWeek?': type({
              'year?': 'number.integer',
              'month?': 'number.integer',
              'day?': 'number.integer',
              'data?': type(type({})).array(),
            }),
            'uniqueOSOfLastWeek?': type({
              'year?': 'number.integer',
              'month?': 'number.integer',
              'day?': 'number.integer',
              'data?': type(type({})).array(),
            }),
            'services?': type({
              'ldap?': type({
                'users?': 'number.integer',
                'enabled?': 'boolean',
                'loginFallback?': 'boolean',
                'encryption?': 'string',
                'mergeUsers?': 'boolean',
                'syncRoles?': 'string',
                'syncRolesAutoRemove?': 'string',
                'syncData?': 'string',
                'syncChannels?': 'string',
                'syncAvatar?': 'boolean',
                'groupFilter?': 'boolean',
                'backgroundSync?': type({
                  'enabled?': 'string',
                  'interval?': 'string',
                  'newUsers?': 'string',
                  'existingUsers?': 'string',
                }),
                'ee?': type({
                  'syncActiveState?': 'string',
                  'syncTeams?': 'string',
                  'syncRoles?': 'string',
                }),
              }),
              'saml?': type({
                'enabled?': 'string',
                'users?': 'number.integer',
                'signatureValidationType?': 'string',
                'generateUsername?': 'string',
                'updateSubscriptionsOnLogin?': 'string',
                'syncRoles?': 'string',
                'userDataCustomFieldMap?': 'boolean',
              }),
              'cas?': type({
                'enabled?': 'boolean',
                'users?': 'number.integer',
                'allowUserCreation?': 'boolean',
                'alwaysSyncUserData?': 'boolean',
              }),
              'oauth?': type({
                'apple?': type({ 'enabled?': 'boolean', 'users?': 'number.integer' }),
                'github?': type({ 'enabled?': 'boolean', 'users?': 'number.integer' }),
                'gitlab?': type({ 'enabled?': 'boolean', 'users?': 'number.integer' }),
                'google?': type({ 'enabled?': 'boolean', 'users?': 'number.integer' }),
                'nextcloud?': type({ 'enabled?': 'boolean', 'users?': 'number.integer' }),
                'custom?': type({}),
              }),
            }),
            'importer?': type({
              'totalCSVImportedUsers?': 'number.integer',
              'totalHipchatEnterpriseImportedUsers?': 'number.integer',
              'totalSlackImportedUsers?': 'number.integer',
              'totalSlackUsersImportedUsers?': 'number.integer',
            }),
            'videoConf?': type({
              'videoConference?': type({
                'started?': 'number.integer',
                'ended?': 'number.integer',
              }),
              'direct?': type({
                'calling?': 'number.integer',
                'started?': 'number.integer',
                'ended?': 'number.integer',
              }),
              'livechat?': type({ 'started?': 'number.integer', 'ended?': 'number.integer' }),
              'settings?': type({
                'provider?': 'string',
                'dms?': 'string',
                'channels?': 'string',
                'groups?': 'string',
                'teams?': 'string',
              }),
            }),
            'contactVerification?': type({
              'totalContacts?': 'number.integer',
              'totalUnknownContacts?': 'number.integer',
              'totalMergedContacts?': 'string',
              'totalConflicts?': 'number.integer',
              'totalResolvedConflicts?': 'string',
              'totalBlockedContacts?': 'number.integer',
              'totalPartiallyBlockedContacts?': 'number.integer',
              'totalFullyBlockedContacts?': 'number.integer',
              'totalVerifiedContacts?': 'number.integer',
              'avgChannelsPerContact?': 'number.integer',
              'totalContactsWithoutChannels?': 'number.integer',
              'totalImportedContacts?': 'string',
              'totalUpsellViews?': 'string',
              'totalUpsellClicks?': 'string',
            }),
            'dashboardCount?': 'number.integer',
            'messageAuditApply?': 'number.integer',
            'messageAuditLoad?': 'number.integer',
            'joinJitsiButton?': 'number.integer',
            'slashCommandsJitsi?': 'number.integer',
            'settings?': type({
              'accounts?': type({ 'account2fa?': 'boolean' }),
              'cannedResponses?': type({ 'cannedResponsesEnabled?': 'boolean' }),
              'e2ee?': type({
                'e2e?': 'boolean',
                'e2eDefaultDirectRoom?': 'boolean',
                'e2eDefaultPrivateRoom?': 'boolean',
              }),
              'email?': type({
                'smtp?': type({
                  'smtpHost?': 'string',
                  'smtpPort?': 'string',
                  'fromEmail?': 'string',
                }),
              }),
              'fileUpload?': type({ 'fileUploadEnable?': 'boolean' }),
              'general?': type({
                'apps?': type({ 'frameworkDevMode?': 'string', 'frameworkEnable?': 'string' }),
                'nps?': type({ 'surveyEnabled?': 'boolean' }),
                'update?': type({ 'updateChecker?': 'boolean' }),
              }),
              'liveStreamAndBroadcasting?': type({
                'liveStream?': 'string',
                'broadcasting?': 'string',
              }),
              'message?': type({
                'allowEditing?': 'boolean',
                'allowDeleting?': 'boolean',
                'allowUnrecognizedSlashCommand?': 'boolean',
                'allowBadWordsFilter?': 'boolean',
                'readReceiptEnabled?': 'boolean',
                'readReceiptStoreUsers?': 'boolean',
              }),
              'push?': type({ 'pushEnable?': 'boolean' }),
              'search?': type({ 'defaultProvider?': type({ 'globalSearchEnabled?': 'string' }) }),
              'threads?': type({ 'threadsEnabled?': 'boolean' }),
              'webRTC?': type({
                'webRTCEnableChannel?': 'string',
                'webRTCEnablePrivate?': 'string',
                'webRTCEnableDirect?': 'string',
              }),
            }),
            'totalBroadcastRooms?': 'number.integer',
            'totalTriggeredEmails?': 'number.integer',
            'pushQueue?': 'number.integer',
            'integrations?': type({
              'totalIntegrations?': 'number.integer',
              'totalIncoming?': 'number.integer',
              'totalIncomingActive?': 'number.integer',
              'totalOutgoing?': 'number.integer',
              'totalOutgoingActive?': 'number.integer',
              'totalWithScriptEnabled?': 'number.integer',
            }),
            'enterprise?': type({
              'modules?': 'string[]',
              'tags?': 'string[]',
              'seatRequests?': 'number.integer',
              'livechatTags?': 'number.integer',
              'cannedResponses?': 'number.integer',
              'slas?': 'number.integer',
              'omnichannelRoomsWithPriorities?': 'number.integer',
              'omnichannelRoomsWithSlas?': 'number.integer',
              'businessUnits?': 'number.integer',
              'omnichannelPdfTranscriptSucceeded?': 'number.integer',
              'livechatMonitors?': 'number.integer',
            }),
            'teams?': type({
              'totalTeams?': 'number.integer',
              'totalRoomsInsideTeams?': 'number.integer',
              'totalDefaultRoomsInsideTeams?': 'number.integer',
            }),
            'totalRoomsWithStarred?': 'number.integer',
            'totalRoomsWithPinned?': 'number.integer',
            'totalUserTOTP?': 'number.integer',
            'totalUserEmail2fa?': 'number.integer',
            'totalPinned?': 'number.integer',
            'totalStarred?': 'number.integer',
            'totalLinkInvitation?': 'number.integer',
            'totalLinkInvitationUses?': 'number.integer',
            'totalEmailInvitation?': 'number.integer',
            'totalE2ERooms?': 'number.integer',
            'logoChange?': 'boolean',
            'showHomeButton?': 'boolean',
            'totalEncryptedMessages?': 'number.integer',
            'totalManuallyAddedUsers?': 'number.integer',
            'totalSubscriptionRoles?': 'number.integer',
            'totalUserRoles?': 'number.integer',
            'totalCustomRoles?': 'number.integer',
            'totalWebRTCCalls?': 'string',
            'uncaughtExceptionsCount?': 'number.integer',
            'push?': 'number.integer',
            'pushSecured?': 'boolean',
            'homeTitleChanged?': 'boolean',
            'homeBodyChanged?': 'boolean',
            'customCSSChanged?': 'boolean',
            'onLogoutCustomScriptChanged?': 'boolean',
            'loggedOutCustomScriptChanged?': 'boolean',
            'loggedInCustomScriptChanged?': 'boolean',
            'dailyPeakConnections?': 'number.integer',
            'maxMonthlyPeakConnections?': 'number.integer',
            'matrixFederation?': type({
              'enabled?': 'boolean',
              'maximumSizeOfPublicRoomsUsers?': 'boolean',
              'biggestRoom?': 'string',
              'smallestRoom?': 'string',
              'amountOfExternalUsers?': 'number.integer',
              'amountOfFederatedRooms?': 'number.integer',
              'externalConnectedServers?': type({
                'quantity?': 'number.integer',
                'servers?': type(type({})).array(),
              }),
            }),
            'createdAt?': 'string',
            '_updatedAt?': 'string',
            'statsToken?': 'string',
          }),
        ).array(),
        'count?': 'number.integer',
        'offset?': 'number.integer',
        'total?': 'number.integer',
        'success?': 'boolean',
      }),
    ),
  getApiV1Statistics: oc
    .route({
      method: 'GET',
      path: '/api/v1/statistics',
      tags: ['Statistics'],
      summary: 'Get Last Statistics',
      description:
        'Statistics about the Rocket.Chat workspace. \n\nPermission required: `view-statistics` \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0   | Removed retired OAuth provider statistics and the `allowUnsafeQueryAndFieldsApiParamsEnabled` field. Returns `403` with `errorType: error-forbidden` instead of `400` when refused.       |\n|8.7.0             | Added the `fips` field to statistics records. |        \n|0.51.0            | Added       |',
    })
    .input(
      type({
        'refresh?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        '_id?': 'string',
        'wizard?': type({
          'organizationType?': 'string',
          'industry?': 'string',
          'size?': 'string',
          'country?': 'string',
          'language?': 'string',
          'serverType?': 'string',
          'registerServer?': 'boolean',
        }),
        'uniqueId?': 'string',
        'installedAt?': 'string',
        'deploymentFingerprintHash?': 'string',
        'deploymentFingerprintVerified?': 'boolean',
        'version?': 'string',
        'tag?': 'string',
        'branch?': 'string',
        'totalUsers?': 'number.integer',
        'activeUsers?': 'number.integer',
        'activeGuests?': 'number.integer',
        'nonActiveUsers?': 'number.integer',
        'appUsers?': 'number.integer',
        'onlineUsers?': 'number.integer',
        'awayUsers?': 'number.integer',
        'busyUsers?': 'number.integer',
        'totalConnectedUsers?': 'number.integer',
        'offlineUsers?': 'number.integer',
        'userLanguages?': type({ 'none?': 'number.integer' }),
        'totalRooms?': 'number.integer',
        'totalChannels?': 'number.integer',
        'totalPrivateGroups?': 'number.integer',
        'totalDirect?': 'number.integer',
        'totalLivechat?': 'number.integer',
        'totalDiscussions?': 'number.integer',
        'totalThreads?': 'number.integer',
        'totalLivechatVisitors?': 'number.integer',
        'totalLivechatAgents?': 'number.integer',
        'totalLivechatManagers?': 'number.integer',
        'livechatEnabled?': 'boolean',
        'isDepartmentRemovalEnabled?': 'boolean',
        'omnichannelSources?': type(type({})).array(),
        'totalLivechatRoomsWithDepartment?': 'number.integer',
        'departments?': 'number.integer',
        'totalTriggers?': 'number.integer',
        'archivedDepartments?': 'number.integer',
        'totalCustomFields?': 'number.integer',
        'totalLivechatPublicCustomFields?': 'number.integer',
        'livechatAutomaticForwardingUnansweredChats?': 'boolean',
        'routingAlgorithm?': 'string',
        'onHoldEnabled?': 'string',
        'lastChattedAgentPreferred?': 'string',
        'assignNewConversationsToContactManager?': 'string',
        'visitorAbandonment?': 'string',
        'emailInboxes?': 'number.integer',
        'BusinessHours?': type({ 'total?': 'number.integer', 'strategy?': 'string' }),
        'chatsOnHold?': 'number.integer',
        'uniqueContactsOfLastMonth?': type({
          'contactsCount?': 'number.integer',
          'conversationsCount?': 'number.integer',
          'sources?': type(type({})).array(),
        }),
        'omnichannelContactsBySource?': type({
          'contactsCount?': 'number.integer',
          'conversationsCount?': 'number.integer',
          'sources?': type(type({})).array(),
        }),
        'totalChannelMessages?': 'number.integer',
        'uniqueContactsOfYesterday?': type({
          'contactsCount?': 'number.integer',
          'conversationsCount?': 'number.integer',
          'sources?': type(type({})).array(),
        }),
        'uniqueContactsOfLastWeek?': type({
          'contactsCount?': 'number.integer',
          'conversationsCount?': 'number.integer',
          'sources?': type(type({})).array(),
        }),
        'totalPrivateGroupMessages?': 'number.integer',
        'totalDiscussionsMessages?': 'number.integer',
        'totalDirectMessages?': 'number.integer',
        'totalLivechatMessages?': 'number.integer',
        'totalMessages?': 'number.integer',
        'lastLogin?': 'string',
        'lastMessageSentAt?': 'string',
        'lastSeenSubscription?': 'string',
        'os?': type({
          'type?': 'string',
          'platform?': 'string',
          'arch?': 'string',
          'release?': 'string',
          'uptime?': 'number',
          'loadavg?': 'number[]',
          'totalmem?': 'number.integer',
          'freemem?': 'number.integer',
          'cpus?': type(
            type({
              'model?': 'string',
              'speed?': 'number.integer',
              'times?': type({
                'user?': 'number.integer',
                'nice?': 'number.integer',
                'sys?': 'number.integer',
                'idle?': 'number.integer',
                'irq?': 'number.integer',
              }),
            }),
          ).array(),
        }),
        'process?': type({
          'nodeVersion?': 'string',
          'pid?': 'number.integer',
          'uptime?': 'number',
        }),
        'deploy?': type({ 'method?': 'string', 'platform?': 'string' }),
        'fips?': 'boolean',
        'readReceiptsEnabled?': 'boolean',
        'readReceiptsDetailed?': 'boolean',
        'enterpriseReady?': 'boolean',
        'fileStoreType?': 'string',
        'uploadsTotal?': 'number.integer',
        'uploadsTotalSize?': 'number.integer',
        'migration?': type({
          '_id?': 'string',
          '_updatedAt?': 'string',
          'locked?': 'boolean',
          'version?': 'number.integer',
        }),
        'instanceCount?': 'number.integer',
        'msEnabled?': 'boolean',
        'oplogEnabled?': 'boolean',
        'mongoVersion?': 'string',
        'mongoStorageEngine?': 'string',
        'apps?': type({
          'engineVersion?': 'string',
          'totalInstalled?': 'number.integer',
          'totalActive?': 'number.integer',
          'totalFailed?': 'number.integer',
          'totalPrivateApps?': 'number.integer',
          'totalPrivateAppsEnabled?': 'number.integer',
        }),
        'uniqueUsersOfYesterday?': type({
          'year?': 'number.integer',
          'month?': 'number.integer',
          'day?': 'number.integer',
          'data?': type(type({})).array(),
        }),
        'uniqueDevicesOfYesterday?': type({
          'year?': 'number.integer',
          'month?': 'number.integer',
          'day?': 'number.integer',
          'data?': type(type({})).array(),
        }),
        'uniqueUsersOfLastMonth?': type({
          'year?': 'number.integer',
          'month?': 'number.integer',
          'day?': 'number.integer',
          'data?': type(type({})).array(),
        }),
        'uniqueUsersOfLastWeek?': type({
          'year?': 'number.integer',
          'month?': 'number.integer',
          'day?': 'number.integer',
          'data?': type(type({})).array(),
        }),
        'uniqueOSOfYesterday?': type({
          'year?': 'number.integer',
          'month?': 'number.integer',
          'day?': 'number.integer',
          'data?': type(type({})).array(),
        }),
        'uniqueDevicesOfLastMonth?': type({
          'year?': 'number.integer',
          'month?': 'number.integer',
          'day?': 'number.integer',
          'data?': type(type({})).array(),
        }),
        'uniqueOSOfLastMonth?': type({
          'year?': 'number.integer',
          'month?': 'number.integer',
          'day?': 'number.integer',
          'data?': type(type({})).array(),
        }),
        'uniqueDevicesOfLastWeek?': type({
          'year?': 'number.integer',
          'month?': 'number.integer',
          'day?': 'number.integer',
          'data?': type(type({})).array(),
        }),
        'uniqueOSOfLastWeek?': type({
          'year?': 'number.integer',
          'month?': 'number.integer',
          'day?': 'number.integer',
          'data?': type(type({})).array(),
        }),
        'services?': type({
          'ldap?': type({
            'users?': 'number.integer',
            'enabled?': 'boolean',
            'loginFallback?': 'boolean',
            'encryption?': 'string',
            'mergeUsers?': 'boolean',
            'syncRoles?': 'string',
            'syncRolesAutoRemove?': 'string',
            'syncData?': 'string',
            'syncChannels?': 'string',
            'syncAvatar?': 'boolean',
            'groupFilter?': 'boolean',
            'backgroundSync?': type({
              'enabled?': 'string',
              'interval?': 'string',
              'newUsers?': 'string',
              'existingUsers?': 'string',
            }),
            'ee?': type({
              'syncActiveState?': 'string',
              'syncTeams?': 'string',
              'syncRoles?': 'string',
            }),
          }),
          'saml?': type({
            'enabled?': 'string',
            'users?': 'number.integer',
            'signatureValidationType?': 'string',
            'generateUsername?': 'string',
            'updateSubscriptionsOnLogin?': 'string',
            'syncRoles?': 'string',
            'userDataCustomFieldMap?': 'boolean',
          }),
          'cas?': type({
            'enabled?': 'boolean',
            'users?': 'number.integer',
            'allowUserCreation?': 'boolean',
            'alwaysSyncUserData?': 'boolean',
          }),
          'oauth?': type({
            'apple?': type({ 'enabled?': 'boolean', 'users?': 'number.integer' }),
            'github?': type({ 'enabled?': 'boolean', 'users?': 'number.integer' }),
            'gitlab?': type({ 'enabled?': 'boolean', 'users?': 'number.integer' }),
            'google?': type({ 'enabled?': 'boolean', 'users?': 'number.integer' }),
            'nextcloud?': type({ 'enabled?': 'boolean', 'users?': 'number.integer' }),
            'custom?': type({}),
          }),
        }),
        'importer?': type({
          'totalCSVImportedUsers?': 'number.integer',
          'totalHipchatEnterpriseImportedUsers?': 'number.integer',
          'totalSlackImportedUsers?': 'number.integer',
          'totalSlackUsersImportedUsers?': 'number.integer',
        }),
        'videoConf?': type({
          'videoConference?': type({ 'started?': 'number.integer', 'ended?': 'number.integer' }),
          'direct?': type({
            'calling?': 'number.integer',
            'started?': 'number.integer',
            'ended?': 'number.integer',
          }),
          'livechat?': type({ 'started?': 'number.integer', 'ended?': 'number.integer' }),
          'settings?': type({
            'provider?': 'string',
            'dms?': 'string',
            'channels?': 'string',
            'groups?': 'string',
            'teams?': 'string',
          }),
        }),
        'contactVerification?': type({
          'totalContacts?': 'number.integer',
          'totalUnknownContacts?': 'number.integer',
          'totalMergedContacts?': 'string',
          'totalConflicts?': 'number.integer',
          'totalResolvedConflicts?': 'string',
          'totalBlockedContacts?': 'number.integer',
          'totalPartiallyBlockedContacts?': 'number.integer',
          'totalFullyBlockedContacts?': 'number.integer',
          'totalVerifiedContacts?': 'number.integer',
          'avgChannelsPerContact?': 'number.integer',
          'totalContactsWithoutChannels?': 'number.integer',
          'totalImportedContacts?': 'string',
          'totalUpsellViews?': 'string',
          'totalUpsellClicks?': 'string',
        }),
        'dashboardCount?': 'number.integer',
        'messageAuditApply?': 'number.integer',
        'messageAuditLoad?': 'number.integer',
        'joinJitsiButton?': 'number.integer',
        'slashCommandsJitsi?': 'number.integer',
        'settings?': type({
          'accounts?': type({ 'account2fa?': 'boolean' }),
          'cannedResponses?': type({ 'cannedResponsesEnabled?': 'boolean' }),
          'e2ee?': type({
            'e2e?': 'boolean',
            'e2eDefaultDirectRoom?': 'boolean',
            'e2eDefaultPrivateRoom?': 'boolean',
          }),
          'email?': type({
            'smtp?': type({ 'smtpHost?': 'string', 'smtpPort?': 'string', 'fromEmail?': 'string' }),
          }),
          'fileUpload?': type({ 'fileUploadEnable?': 'boolean' }),
          'general?': type({
            'apps?': type({ 'frameworkDevMode?': 'string', 'frameworkEnable?': 'string' }),
            'nps?': type({ 'surveyEnabled?': 'boolean' }),
            'update?': type({ 'updateChecker?': 'boolean' }),
          }),
          'liveStreamAndBroadcasting?': type({
            'liveStream?': 'string',
            'broadcasting?': 'string',
          }),
          'message?': type({
            'allowEditing?': 'boolean',
            'allowDeleting?': 'boolean',
            'allowUnrecognizedSlashCommand?': 'boolean',
            'allowBadWordsFilter?': 'boolean',
            'readReceiptEnabled?': 'boolean',
            'readReceiptStoreUsers?': 'boolean',
          }),
          'push?': type({ 'pushEnable?': 'boolean' }),
          'search?': type({ 'defaultProvider?': type({ 'globalSearchEnabled?': 'string' }) }),
          'threads?': type({ 'threadsEnabled?': 'boolean' }),
          'webRTC?': type({
            'webRTCEnableChannel?': 'string',
            'webRTCEnablePrivate?': 'string',
            'webRTCEnableDirect?': 'string',
          }),
        }),
        'totalBroadcastRooms?': 'number.integer',
        'totalTriggeredEmails?': 'number.integer',
        'pushQueue?': 'number.integer',
        'integrations?': type({
          'totalIntegrations?': 'number.integer',
          'totalIncoming?': 'number.integer',
          'totalIncomingActive?': 'number.integer',
          'totalOutgoing?': 'number.integer',
          'totalOutgoingActive?': 'number.integer',
          'totalWithScriptEnabled?': 'number.integer',
        }),
        'enterprise?': type({
          'modules?': 'string[]',
          'tags?': 'string[]',
          'seatRequests?': 'number.integer',
          'livechatTags?': 'number.integer',
          'cannedResponses?': 'number.integer',
          'slas?': 'number.integer',
          'omnichannelRoomsWithPriorities?': 'number.integer',
          'omnichannelRoomsWithSlas?': 'number.integer',
          'businessUnits?': 'number.integer',
          'omnichannelPdfTranscriptSucceeded?': 'number.integer',
          'livechatMonitors?': 'number.integer',
        }),
        'teams?': type({
          'totalTeams?': 'number.integer',
          'totalRoomsInsideTeams?': 'number.integer',
          'totalDefaultRoomsInsideTeams?': 'number.integer',
        }),
        'totalRoomsWithStarred?': 'number.integer',
        'totalRoomsWithPinned?': 'number.integer',
        'totalUserTOTP?': 'number.integer',
        'totalUserEmail2fa?': 'number.integer',
        'totalPinned?': 'number.integer',
        'totalStarred?': 'number.integer',
        'totalLinkInvitation?': 'number.integer',
        'totalLinkInvitationUses?': 'number.integer',
        'totalEmailInvitation?': 'number.integer',
        'totalE2ERooms?': 'number.integer',
        'logoChange?': 'boolean',
        'showHomeButton?': 'boolean',
        'totalEncryptedMessages?': 'number.integer',
        'totalManuallyAddedUsers?': 'number.integer',
        'totalSubscriptionRoles?': 'number.integer',
        'totalUserRoles?': 'number.integer',
        'totalCustomRoles?': 'number.integer',
        'totalWebRTCCalls?': 'string',
        'uncaughtExceptionsCount?': 'number.integer',
        'push?': 'number.integer',
        'pushSecured?': 'boolean',
        'homeTitleChanged?': 'boolean',
        'homeBodyChanged?': 'boolean',
        'customCSSChanged?': 'boolean',
        'onLogoutCustomScriptChanged?': 'boolean',
        'loggedOutCustomScriptChanged?': 'boolean',
        'loggedInCustomScriptChanged?': 'boolean',
        'dailyPeakConnections?': 'number.integer',
        'maxMonthlyPeakConnections?': 'number.integer',
        'matrixFederation?': type({
          'enabled?': 'boolean',
          'maximumSizeOfPublicRoomsUsers?': 'boolean',
          'biggestRoom?': 'string',
          'smallestRoom?': 'string',
          'amountOfExternalUsers?': 'number.integer',
          'amountOfFederatedRooms?': 'number.integer',
          'externalConnectedServers?': type({
            'quantity?': 'number.integer',
            'servers?': type(type({})).array(),
          }),
        }),
        'createdAt?': 'string',
        '_updatedAt?': 'string',
        'statsToken?': 'string',
        'success?': 'boolean',
      }),
    ),
  postApiV1StatisticsTelemetry: oc
    .route({
      method: 'POST',
      path: '/api/v1/statistics.telemetry',
      tags: ['Statistics'],
      summary: 'Send Telemetry Events',
      description:
        'Send one or more telemetry events to the workspace. Each event increases a usage counter that is stored as a workspace setting.\n\nThe workspace processes the events in the order you send them. If an event has an unknown `eventName`, the request fails with `event not found`, but the events before it in the list are still processed.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 4.6.0   | Added       |',
    })
    .input(
      type({
        params: type(
          type({
            eventName: type("'slashCommandsStats' | 'updateCounter'").describe(
              'The event type. Either `slashCommandsStats` or `updateCounter`.',
            ),
            'timestamp?': type('number').describe(
              'The time the event happened, as a Unix timestamp in milliseconds.',
            ),
            'command?': type('string').describe(
              "The slash command that was run, without the leading `/`. Use with the `slashCommandsStats` event.\nThe `jitsi` command increases the `Jitsi_Start_SlashCommands_Count` setting by 1. Other commands return a success response but don't change any counter.",
            ),
            'settingsId?': type('string').describe(
              'The ID of the counter setting to increase by 1. Use with the `updateCounter` event.',
            ),
          }),
        )
          .array()
          .describe('The list of telemetry events to send. Each event is an object.'),
      }),
    )
    .output(type({ 'success?': 'boolean' })),
  getApiV1EngagementDashboardUsersNewUsers: oc
    .route({
      method: 'GET',
      path: '/api/v1/engagement-dashboard/users/new-users',
      tags: ['Users Engagement'],
      summary: 'Get New Users',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nRetrieve the metrics of newly registered users during a specific period.\n\nPermission required: `view-engagement-dashboard`\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.1.0            | Unknown query parameters return `400`. Validation error messages changed. |\n|3.1.0            | Added       |',
    })
    .input(type({ start: type('string'), end: type('string') }))
    .output(
      type({
        'days?': type(type({ 'day?': 'string', 'users?': 'number.integer' })).array(),
        'period?': type({ 'count?': 'number.integer', 'variation?': 'number.integer' }),
        'yesterday?': type({ 'count?': 'number.integer', 'variation?': 'number.integer' }),
        'success?': 'boolean',
      }),
    ),
  getApiV1EngagementDashboardUsersActiveUsers: oc
    .route({
      method: 'GET',
      path: '/api/v1/engagement-dashboard/users/active-users',
      tags: ['Users Engagement'],
      summary: 'Get Active Users',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nRetrieve the metrics of active users in the workspace during a specific period.\n\nPermission required: `view-engagement-dashboard` \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.1.0            | Unknown query parameters return `400`. Validation error messages changed. |\n|3.1.0            | Added       |',
    })
    .input(type({ start: type('string'), end: type('string') }))
    .output(
      type({
        'month?': type(
          type({
            'usersList?': 'string[]',
            'users?': 'number.integer',
            'day?': 'number.integer',
            'month?': 'number.integer',
            'year?': 'number.integer',
          }),
        ).array(),
        'success?': 'boolean',
      }),
    ),
  getApiV1EngagementDashboardUsersUsersByTimeOfTheDayInAWeek: oc
    .route({
      method: 'GET',
      path: '/api/v1/engagement-dashboard/users/users-by-time-of-the-day-in-a-week',
      tags: ['Users Engagement'],
      summary: 'Get User By Time of the Day',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nRetrieve users by hours at a particular time of the day in a week.\n\nPermission required: `view-engagement-dashboard`  \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.1.0            | Unknown query parameters return `400`. Validation error messages changed. |\n|3.1.0            | Added       |',
    })
    .input(type({ start: type('string'), end: type('string') }))
    .output(
      type({
        'week?': type(
          type({
            'users?': 'number.integer',
            'hour?': 'number.integer',
            'day?': 'number.integer',
            'month?': 'number.integer',
            'year?': 'number.integer',
          }),
        ).array(),
        'success?': 'boolean',
      }),
    ),
  getApiV1EngagementDashboardUsersChatBusierHourlyData: oc
    .route({
      method: 'GET',
      path: '/api/v1/engagement-dashboard/users/chat-busier/hourly-data',
      tags: ['Users Engagement'],
      summary: 'Get Hourly Data When Chat is Busier',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nRetrieve hourly data when chat is busier.\n\nPermission required: `view-engagement-dashboard` \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.1.0            | Unknown query parameters return `400`. Validation error messages changed. |\n|3.1.0            | Added       |',
    })
    .input(type({ start: type('string') }))
    .output(
      type({
        'hours?': type(type({ 'users?': 'number.integer', 'hour?': 'number.integer' })).array(),
        'success?': 'boolean',
      }),
    ),
  getApiV1EngagementDashboardUsersChatBusierWeeklyData: oc
    .route({
      method: 'GET',
      path: '/api/v1/engagement-dashboard/users/chat-busier/weekly-data',
      tags: ['Users Engagement'],
      summary: 'Get Weekly Data When Chat is Busier',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nRetrieves weekly data when chat is busier. \n\nPermission required: `view-engagement-dashboard` \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.1.0            | Unknown query parameters return `400`. Validation error messages changed. |\n|3.1.0            | Added       |',
    })
    .input(type({ start: type('string') }))
    .output(
      type({
        'month?': type(
          type({
            'users?': 'number.integer',
            'day?': 'number.integer',
            'month?': 'number.integer',
            'year?': 'number.integer',
          }),
        ).array(),
        'success?': 'boolean',
      }),
    ),
  getApiV1EngagementDashboardMessagesMessagesSent: oc
    .route({
      method: 'GET',
      path: '/api/v1/engagement-dashboard/messages/messages-sent',
      tags: ['Messages Engagement'],
      summary: 'Get Number of Sent Messages',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nRetrieve the number of messages sent daily during a specific period.\n\nPermission required: `view-engagement-dashboard` \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.1.0            | Unknown query parameters return `400`. Validation error messages changed. |\n|3.1.0            | Added       |',
    })
    .input(type({ start: type('string'), end: type('string') }))
    .output(
      type({
        'days?': type(type({ 'day?': 'string', 'messages?': 'number.integer' })).array(),
        'period?': type({ 'count?': 'number.integer', 'variation?': 'number.integer' }),
        'yesterday?': type({ 'count?': 'number.integer', 'variation?': 'number.integer' }),
        'success?': 'boolean',
      }),
    ),
  getApiV1EngagementDashboardMessagesOrigin: oc
    .route({
      method: 'GET',
      path: '/api/v1/engagement-dashboard/messages/origin',
      tags: ['Messages Engagement'],
      summary: 'Get Origin of Message Sent',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nGet the origin of messages sent during a specific period. It highlights the number of messages sent in private channels, private chats, and public channels.\n\nPermission required: `view-engagement-dashboard` \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.1.0            | Unknown query parameters return `400`. Validation error messages changed. |\n|3.1.0            | Added       |',
      successDescription:
        '`t` denotes the type of room where the messages are sent. The types of rooms can be any of the following:\n  - `d` represents Private Chats\n  - `c` represents Public Channels\n  - `p` represents Private Channels',
    })
    .input(type({ start: type('string'), end: type('string') }))
    .output(
      type({
        'origins?': type(type({ 'messages?': 'number.integer', 't?': 'string' })).array(),
        'success?': 'boolean',
      }),
    ),
  getApiV1EngagementDashboardMessagesTopFivePopularChannels: oc
    .route({
      method: 'GET',
      path: '/api/v1/engagement-dashboard/messages/top-five-popular-channels',
      tags: ['Messages Engagement'],
      summary: 'Get the Most Popular Channels',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nRetrieves the top 5 popular channels in your workspace by the number of messages sent. It highlights the number of messages sent in private channels, private chats, and public channels. \n\nPermission required: `view-engagement-dashboard` \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.1.0            | Unknown query parameters return `400`. Validation error messages changed. |\n|3.1.0            | Added       |',
      successDescription:
        '`t` denotes the type of room where the messages are sent. The types of rooms can be any of the following:\n  - `d` represents Private Chats\n  - `c` represents Public Channels\n  - `p` represents Private Channels"',
    })
    .input(type({ start: type('string'), end: type('string') }))
    .output(
      type({
        'channels?': type(
          type({
            'messages?': 'number.integer',
            't?': 'string',
            'name?': 'string',
            'usernames?': type(type({})).array(),
          }),
        ).array(),
        'success?': 'boolean',
      }),
    ),
  getApiV1EngagementDashboardChannelsList: oc
    .route({
      method: 'GET',
      path: '/api/v1/engagement-dashboard/channels/list',
      tags: ['Channels Engagement'],
      summary: 'Get Channels Engagement',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nRetrieve all active channels and the number of messages in each channel within a specific period.\n\nPermission required: `view-engagement-dashboard` \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.1.0            | Unknown query parameters return `400`. Validation error messages changed. |\n|3.1.0            | Added       |',
    })
    .input(
      type({
        start: type('string'),
        end: type('string'),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        'channels?': type(
          type({
            'room?': type({
              '_id?': 'string',
              'name?': 'string',
              'ts?': 'string',
              't?': 'string',
              '_updatedAt?': 'string',
            }),
            'messages?': 'number.integer',
            'lastWeekMessages?': 'number.integer',
            'diffFromLastWeek?': 'number.integer',
          }),
        ).array(),
        'total?': 'number.integer',
        'offset?': 'number.integer',
        'count?': 'number.integer',
        'success?': 'boolean',
      }),
    ),
}
