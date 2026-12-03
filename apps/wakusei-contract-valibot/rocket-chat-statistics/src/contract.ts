import { oc } from '@orpc/contract'
import * as v from 'valibot'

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
      v.object({
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort: v.optional(v.any()),
      }),
    )
    .output(
      v.partial(
        v.object({
          statistics: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                wizard: v.partial(
                  v.object({
                    organizationType: v.string(),
                    industry: v.string(),
                    size: v.string(),
                    country: v.string(),
                    language: v.string(),
                    serverType: v.string(),
                    registerServer: v.boolean(),
                  }),
                ),
                uniqueId: v.string(),
                installedAt: v.string(),
                deploymentFingerprintHash: v.string(),
                deploymentFingerprintVerified: v.boolean(),
                version: v.string(),
                tag: v.string(),
                branch: v.string(),
                totalUsers: v.pipe(v.number(), v.integer()),
                activeUsers: v.pipe(v.number(), v.integer()),
                activeGuests: v.pipe(v.number(), v.integer()),
                nonActiveUsers: v.pipe(v.number(), v.integer()),
                appUsers: v.pipe(v.number(), v.integer()),
                onlineUsers: v.pipe(v.number(), v.integer()),
                awayUsers: v.pipe(v.number(), v.integer()),
                busyUsers: v.pipe(v.number(), v.integer()),
                totalConnectedUsers: v.pipe(v.number(), v.integer()),
                offlineUsers: v.pipe(v.number(), v.integer()),
                userLanguages: v.partial(v.object({ none: v.pipe(v.number(), v.integer()) })),
                totalRooms: v.pipe(v.number(), v.integer()),
                totalChannels: v.pipe(v.number(), v.integer()),
                totalPrivateGroups: v.pipe(v.number(), v.integer()),
                totalDirect: v.pipe(v.number(), v.integer()),
                totalLivechat: v.pipe(v.number(), v.integer()),
                totalDiscussions: v.pipe(v.number(), v.integer()),
                totalThreads: v.pipe(v.number(), v.integer()),
                totalLivechatVisitors: v.pipe(v.number(), v.integer()),
                totalLivechatAgents: v.pipe(v.number(), v.integer()),
                totalLivechatManagers: v.pipe(v.number(), v.integer()),
                livechatEnabled: v.boolean(),
                isDepartmentRemovalEnabled: v.boolean(),
                omnichannelSources: v.array(v.partial(v.object({}))),
                totalLivechatRoomsWithDepartment: v.pipe(v.number(), v.integer()),
                departments: v.pipe(v.number(), v.integer()),
                totalTriggers: v.pipe(v.number(), v.integer()),
                archivedDepartments: v.pipe(v.number(), v.integer()),
                totalCustomFields: v.pipe(v.number(), v.integer()),
                totalLivechatPublicCustomFields: v.pipe(v.number(), v.integer()),
                livechatAutomaticForwardingUnansweredChats: v.boolean(),
                routingAlgorithm: v.string(),
                onHoldEnabled: v.string(),
                lastChattedAgentPreferred: v.string(),
                assignNewConversationsToContactManager: v.string(),
                visitorAbandonment: v.string(),
                emailInboxes: v.pipe(v.number(), v.integer()),
                BusinessHours: v.partial(
                  v.object({ total: v.pipe(v.number(), v.integer()), strategy: v.string() }),
                ),
                chatsOnHold: v.pipe(v.number(), v.integer()),
                uniqueContactsOfLastMonth: v.partial(
                  v.object({
                    contactsCount: v.pipe(v.number(), v.integer()),
                    conversationsCount: v.pipe(v.number(), v.integer()),
                    sources: v.array(v.partial(v.object({}))),
                  }),
                ),
                omnichannelContactsBySource: v.partial(
                  v.object({
                    contactsCount: v.pipe(v.number(), v.integer()),
                    conversationsCount: v.pipe(v.number(), v.integer()),
                    sources: v.array(v.partial(v.object({}))),
                  }),
                ),
                totalChannelMessages: v.pipe(v.number(), v.integer()),
                uniqueContactsOfYesterday: v.partial(
                  v.object({
                    contactsCount: v.pipe(v.number(), v.integer()),
                    conversationsCount: v.pipe(v.number(), v.integer()),
                    sources: v.array(v.partial(v.object({}))),
                  }),
                ),
                uniqueContactsOfLastWeek: v.partial(
                  v.object({
                    contactsCount: v.pipe(v.number(), v.integer()),
                    conversationsCount: v.pipe(v.number(), v.integer()),
                    sources: v.array(v.partial(v.object({}))),
                  }),
                ),
                totalPrivateGroupMessages: v.pipe(v.number(), v.integer()),
                totalDiscussionsMessages: v.pipe(v.number(), v.integer()),
                totalDirectMessages: v.pipe(v.number(), v.integer()),
                totalLivechatMessages: v.pipe(v.number(), v.integer()),
                totalMessages: v.pipe(v.number(), v.integer()),
                lastLogin: v.string(),
                lastMessageSentAt: v.string(),
                lastSeenSubscription: v.string(),
                os: v.partial(
                  v.object({
                    type: v.string(),
                    platform: v.string(),
                    arch: v.string(),
                    release: v.string(),
                    uptime: v.number(),
                    loadavg: v.array(v.number()),
                    totalmem: v.pipe(v.number(), v.integer()),
                    freemem: v.pipe(v.number(), v.integer()),
                    cpus: v.array(
                      v.partial(
                        v.object({
                          model: v.string(),
                          speed: v.pipe(v.number(), v.integer()),
                          times: v.partial(
                            v.object({
                              user: v.pipe(v.number(), v.integer()),
                              nice: v.pipe(v.number(), v.integer()),
                              sys: v.pipe(v.number(), v.integer()),
                              idle: v.pipe(v.number(), v.integer()),
                              irq: v.pipe(v.number(), v.integer()),
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
                process: v.partial(
                  v.object({
                    nodeVersion: v.string(),
                    pid: v.pipe(v.number(), v.integer()),
                    uptime: v.number(),
                  }),
                ),
                deploy: v.partial(v.object({ method: v.string(), platform: v.string() })),
                fips: v.boolean(),
                readReceiptsEnabled: v.boolean(),
                readReceiptsDetailed: v.boolean(),
                enterpriseReady: v.boolean(),
                fileStoreType: v.string(),
                uploadsTotal: v.pipe(v.number(), v.integer()),
                uploadsTotalSize: v.pipe(v.number(), v.integer()),
                migration: v.partial(
                  v.object({
                    _id: v.string(),
                    _updatedAt: v.string(),
                    locked: v.boolean(),
                    version: v.pipe(v.number(), v.integer()),
                  }),
                ),
                instanceCount: v.pipe(v.number(), v.integer()),
                msEnabled: v.boolean(),
                oplogEnabled: v.boolean(),
                mongoVersion: v.string(),
                mongoStorageEngine: v.string(),
                apps: v.partial(
                  v.object({
                    engineVersion: v.string(),
                    totalInstalled: v.pipe(v.number(), v.integer()),
                    totalActive: v.pipe(v.number(), v.integer()),
                    totalFailed: v.pipe(v.number(), v.integer()),
                    totalPrivateApps: v.pipe(v.number(), v.integer()),
                    totalPrivateAppsEnabled: v.pipe(v.number(), v.integer()),
                  }),
                ),
                uniqueUsersOfYesterday: v.partial(
                  v.object({
                    year: v.pipe(v.number(), v.integer()),
                    month: v.pipe(v.number(), v.integer()),
                    day: v.pipe(v.number(), v.integer()),
                    data: v.array(v.partial(v.object({}))),
                  }),
                ),
                uniqueDevicesOfYesterday: v.partial(
                  v.object({
                    year: v.pipe(v.number(), v.integer()),
                    month: v.pipe(v.number(), v.integer()),
                    day: v.pipe(v.number(), v.integer()),
                    data: v.array(v.partial(v.object({}))),
                  }),
                ),
                uniqueUsersOfLastMonth: v.partial(
                  v.object({
                    year: v.pipe(v.number(), v.integer()),
                    month: v.pipe(v.number(), v.integer()),
                    day: v.pipe(v.number(), v.integer()),
                    data: v.array(v.partial(v.object({}))),
                  }),
                ),
                uniqueUsersOfLastWeek: v.partial(
                  v.object({
                    year: v.pipe(v.number(), v.integer()),
                    month: v.pipe(v.number(), v.integer()),
                    day: v.pipe(v.number(), v.integer()),
                    data: v.array(v.partial(v.object({}))),
                  }),
                ),
                uniqueOSOfYesterday: v.partial(
                  v.object({
                    year: v.pipe(v.number(), v.integer()),
                    month: v.pipe(v.number(), v.integer()),
                    day: v.pipe(v.number(), v.integer()),
                    data: v.array(v.partial(v.object({}))),
                  }),
                ),
                uniqueDevicesOfLastMonth: v.partial(
                  v.object({
                    year: v.pipe(v.number(), v.integer()),
                    month: v.pipe(v.number(), v.integer()),
                    day: v.pipe(v.number(), v.integer()),
                    data: v.array(v.partial(v.object({}))),
                  }),
                ),
                uniqueOSOfLastMonth: v.partial(
                  v.object({
                    year: v.pipe(v.number(), v.integer()),
                    month: v.pipe(v.number(), v.integer()),
                    day: v.pipe(v.number(), v.integer()),
                    data: v.array(v.partial(v.object({}))),
                  }),
                ),
                uniqueDevicesOfLastWeek: v.partial(
                  v.object({
                    year: v.pipe(v.number(), v.integer()),
                    month: v.pipe(v.number(), v.integer()),
                    day: v.pipe(v.number(), v.integer()),
                    data: v.array(v.partial(v.object({}))),
                  }),
                ),
                uniqueOSOfLastWeek: v.partial(
                  v.object({
                    year: v.pipe(v.number(), v.integer()),
                    month: v.pipe(v.number(), v.integer()),
                    day: v.pipe(v.number(), v.integer()),
                    data: v.array(v.partial(v.object({}))),
                  }),
                ),
                services: v.partial(
                  v.object({
                    ldap: v.partial(
                      v.object({
                        users: v.pipe(v.number(), v.integer()),
                        enabled: v.boolean(),
                        loginFallback: v.boolean(),
                        encryption: v.string(),
                        mergeUsers: v.boolean(),
                        syncRoles: v.string(),
                        syncRolesAutoRemove: v.string(),
                        syncData: v.string(),
                        syncChannels: v.string(),
                        syncAvatar: v.boolean(),
                        groupFilter: v.boolean(),
                        backgroundSync: v.partial(
                          v.object({
                            enabled: v.string(),
                            interval: v.string(),
                            newUsers: v.string(),
                            existingUsers: v.string(),
                          }),
                        ),
                        ee: v.partial(
                          v.object({
                            syncActiveState: v.string(),
                            syncTeams: v.string(),
                            syncRoles: v.string(),
                          }),
                        ),
                      }),
                    ),
                    saml: v.partial(
                      v.object({
                        enabled: v.string(),
                        users: v.pipe(v.number(), v.integer()),
                        signatureValidationType: v.string(),
                        generateUsername: v.string(),
                        updateSubscriptionsOnLogin: v.string(),
                        syncRoles: v.string(),
                        userDataCustomFieldMap: v.boolean(),
                      }),
                    ),
                    cas: v.partial(
                      v.object({
                        enabled: v.boolean(),
                        users: v.pipe(v.number(), v.integer()),
                        allowUserCreation: v.boolean(),
                        alwaysSyncUserData: v.boolean(),
                      }),
                    ),
                    oauth: v.partial(
                      v.object({
                        apple: v.partial(
                          v.object({
                            enabled: v.boolean(),
                            users: v.pipe(v.number(), v.integer()),
                          }),
                        ),
                        github: v.partial(
                          v.object({
                            enabled: v.boolean(),
                            users: v.pipe(v.number(), v.integer()),
                          }),
                        ),
                        gitlab: v.partial(
                          v.object({
                            enabled: v.boolean(),
                            users: v.pipe(v.number(), v.integer()),
                          }),
                        ),
                        google: v.partial(
                          v.object({
                            enabled: v.boolean(),
                            users: v.pipe(v.number(), v.integer()),
                          }),
                        ),
                        nextcloud: v.partial(
                          v.object({
                            enabled: v.boolean(),
                            users: v.pipe(v.number(), v.integer()),
                          }),
                        ),
                        custom: v.partial(v.object({})),
                      }),
                    ),
                  }),
                ),
                importer: v.partial(
                  v.object({
                    totalCSVImportedUsers: v.pipe(v.number(), v.integer()),
                    totalHipchatEnterpriseImportedUsers: v.pipe(v.number(), v.integer()),
                    totalSlackImportedUsers: v.pipe(v.number(), v.integer()),
                    totalSlackUsersImportedUsers: v.pipe(v.number(), v.integer()),
                  }),
                ),
                videoConf: v.partial(
                  v.object({
                    videoConference: v.partial(
                      v.object({
                        started: v.pipe(v.number(), v.integer()),
                        ended: v.pipe(v.number(), v.integer()),
                      }),
                    ),
                    direct: v.partial(
                      v.object({
                        calling: v.pipe(v.number(), v.integer()),
                        started: v.pipe(v.number(), v.integer()),
                        ended: v.pipe(v.number(), v.integer()),
                      }),
                    ),
                    livechat: v.partial(
                      v.object({
                        started: v.pipe(v.number(), v.integer()),
                        ended: v.pipe(v.number(), v.integer()),
                      }),
                    ),
                    settings: v.partial(
                      v.object({
                        provider: v.string(),
                        dms: v.string(),
                        channels: v.string(),
                        groups: v.string(),
                        teams: v.string(),
                      }),
                    ),
                  }),
                ),
                contactVerification: v.partial(
                  v.object({
                    totalContacts: v.pipe(v.number(), v.integer()),
                    totalUnknownContacts: v.pipe(v.number(), v.integer()),
                    totalMergedContacts: v.string(),
                    totalConflicts: v.pipe(v.number(), v.integer()),
                    totalResolvedConflicts: v.string(),
                    totalBlockedContacts: v.pipe(v.number(), v.integer()),
                    totalPartiallyBlockedContacts: v.pipe(v.number(), v.integer()),
                    totalFullyBlockedContacts: v.pipe(v.number(), v.integer()),
                    totalVerifiedContacts: v.pipe(v.number(), v.integer()),
                    avgChannelsPerContact: v.pipe(v.number(), v.integer()),
                    totalContactsWithoutChannels: v.pipe(v.number(), v.integer()),
                    totalImportedContacts: v.string(),
                    totalUpsellViews: v.string(),
                    totalUpsellClicks: v.string(),
                  }),
                ),
                dashboardCount: v.pipe(v.number(), v.integer()),
                messageAuditApply: v.pipe(v.number(), v.integer()),
                messageAuditLoad: v.pipe(v.number(), v.integer()),
                joinJitsiButton: v.pipe(v.number(), v.integer()),
                slashCommandsJitsi: v.pipe(v.number(), v.integer()),
                settings: v.partial(
                  v.object({
                    accounts: v.partial(v.object({ account2fa: v.boolean() })),
                    cannedResponses: v.partial(v.object({ cannedResponsesEnabled: v.boolean() })),
                    e2ee: v.partial(
                      v.object({
                        e2e: v.boolean(),
                        e2eDefaultDirectRoom: v.boolean(),
                        e2eDefaultPrivateRoom: v.boolean(),
                      }),
                    ),
                    email: v.partial(
                      v.object({
                        smtp: v.partial(
                          v.object({
                            smtpHost: v.string(),
                            smtpPort: v.string(),
                            fromEmail: v.string(),
                          }),
                        ),
                      }),
                    ),
                    fileUpload: v.partial(v.object({ fileUploadEnable: v.boolean() })),
                    general: v.partial(
                      v.object({
                        apps: v.partial(
                          v.object({ frameworkDevMode: v.string(), frameworkEnable: v.string() }),
                        ),
                        nps: v.partial(v.object({ surveyEnabled: v.boolean() })),
                        update: v.partial(v.object({ updateChecker: v.boolean() })),
                      }),
                    ),
                    liveStreamAndBroadcasting: v.partial(
                      v.object({ liveStream: v.string(), broadcasting: v.string() }),
                    ),
                    message: v.partial(
                      v.object({
                        allowEditing: v.boolean(),
                        allowDeleting: v.boolean(),
                        allowUnrecognizedSlashCommand: v.boolean(),
                        allowBadWordsFilter: v.boolean(),
                        readReceiptEnabled: v.boolean(),
                        readReceiptStoreUsers: v.boolean(),
                      }),
                    ),
                    push: v.partial(v.object({ pushEnable: v.boolean() })),
                    search: v.partial(
                      v.object({
                        defaultProvider: v.partial(v.object({ globalSearchEnabled: v.string() })),
                      }),
                    ),
                    threads: v.partial(v.object({ threadsEnabled: v.boolean() })),
                    webRTC: v.partial(
                      v.object({
                        webRTCEnableChannel: v.string(),
                        webRTCEnablePrivate: v.string(),
                        webRTCEnableDirect: v.string(),
                      }),
                    ),
                  }),
                ),
                totalBroadcastRooms: v.pipe(v.number(), v.integer()),
                totalTriggeredEmails: v.pipe(v.number(), v.integer()),
                pushQueue: v.pipe(v.number(), v.integer()),
                integrations: v.partial(
                  v.object({
                    totalIntegrations: v.pipe(v.number(), v.integer()),
                    totalIncoming: v.pipe(v.number(), v.integer()),
                    totalIncomingActive: v.pipe(v.number(), v.integer()),
                    totalOutgoing: v.pipe(v.number(), v.integer()),
                    totalOutgoingActive: v.pipe(v.number(), v.integer()),
                    totalWithScriptEnabled: v.pipe(v.number(), v.integer()),
                  }),
                ),
                enterprise: v.partial(
                  v.object({
                    modules: v.array(v.string()),
                    tags: v.array(v.string()),
                    seatRequests: v.pipe(v.number(), v.integer()),
                    livechatTags: v.pipe(v.number(), v.integer()),
                    cannedResponses: v.pipe(v.number(), v.integer()),
                    slas: v.pipe(v.number(), v.integer()),
                    omnichannelRoomsWithPriorities: v.pipe(v.number(), v.integer()),
                    omnichannelRoomsWithSlas: v.pipe(v.number(), v.integer()),
                    businessUnits: v.pipe(v.number(), v.integer()),
                    omnichannelPdfTranscriptSucceeded: v.pipe(v.number(), v.integer()),
                    livechatMonitors: v.pipe(v.number(), v.integer()),
                  }),
                ),
                teams: v.partial(
                  v.object({
                    totalTeams: v.pipe(v.number(), v.integer()),
                    totalRoomsInsideTeams: v.pipe(v.number(), v.integer()),
                    totalDefaultRoomsInsideTeams: v.pipe(v.number(), v.integer()),
                  }),
                ),
                totalRoomsWithStarred: v.pipe(v.number(), v.integer()),
                totalRoomsWithPinned: v.pipe(v.number(), v.integer()),
                totalUserTOTP: v.pipe(v.number(), v.integer()),
                totalUserEmail2fa: v.pipe(v.number(), v.integer()),
                totalPinned: v.pipe(v.number(), v.integer()),
                totalStarred: v.pipe(v.number(), v.integer()),
                totalLinkInvitation: v.pipe(v.number(), v.integer()),
                totalLinkInvitationUses: v.pipe(v.number(), v.integer()),
                totalEmailInvitation: v.pipe(v.number(), v.integer()),
                totalE2ERooms: v.pipe(v.number(), v.integer()),
                logoChange: v.boolean(),
                showHomeButton: v.boolean(),
                totalEncryptedMessages: v.pipe(v.number(), v.integer()),
                totalManuallyAddedUsers: v.pipe(v.number(), v.integer()),
                totalSubscriptionRoles: v.pipe(v.number(), v.integer()),
                totalUserRoles: v.pipe(v.number(), v.integer()),
                totalCustomRoles: v.pipe(v.number(), v.integer()),
                totalWebRTCCalls: v.string(),
                uncaughtExceptionsCount: v.pipe(v.number(), v.integer()),
                push: v.pipe(v.number(), v.integer()),
                pushSecured: v.boolean(),
                homeTitleChanged: v.boolean(),
                homeBodyChanged: v.boolean(),
                customCSSChanged: v.boolean(),
                onLogoutCustomScriptChanged: v.boolean(),
                loggedOutCustomScriptChanged: v.boolean(),
                loggedInCustomScriptChanged: v.boolean(),
                dailyPeakConnections: v.pipe(v.number(), v.integer()),
                maxMonthlyPeakConnections: v.pipe(v.number(), v.integer()),
                matrixFederation: v.partial(
                  v.object({
                    enabled: v.boolean(),
                    maximumSizeOfPublicRoomsUsers: v.boolean(),
                    biggestRoom: v.string(),
                    smallestRoom: v.string(),
                    amountOfExternalUsers: v.pipe(v.number(), v.integer()),
                    amountOfFederatedRooms: v.pipe(v.number(), v.integer()),
                    externalConnectedServers: v.partial(
                      v.object({
                        quantity: v.pipe(v.number(), v.integer()),
                        servers: v.array(v.partial(v.object({}))),
                      }),
                    ),
                  }),
                ),
                createdAt: v.string(),
                _updatedAt: v.string(),
                statsToken: v.string(),
              }),
            ),
          ),
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        refresh: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          _id: v.string(),
          wizard: v.partial(
            v.object({
              organizationType: v.string(),
              industry: v.string(),
              size: v.string(),
              country: v.string(),
              language: v.string(),
              serverType: v.string(),
              registerServer: v.boolean(),
            }),
          ),
          uniqueId: v.string(),
          installedAt: v.string(),
          deploymentFingerprintHash: v.string(),
          deploymentFingerprintVerified: v.boolean(),
          version: v.string(),
          tag: v.string(),
          branch: v.string(),
          totalUsers: v.pipe(v.number(), v.integer()),
          activeUsers: v.pipe(v.number(), v.integer()),
          activeGuests: v.pipe(v.number(), v.integer()),
          nonActiveUsers: v.pipe(v.number(), v.integer()),
          appUsers: v.pipe(v.number(), v.integer()),
          onlineUsers: v.pipe(v.number(), v.integer()),
          awayUsers: v.pipe(v.number(), v.integer()),
          busyUsers: v.pipe(v.number(), v.integer()),
          totalConnectedUsers: v.pipe(v.number(), v.integer()),
          offlineUsers: v.pipe(v.number(), v.integer()),
          userLanguages: v.partial(v.object({ none: v.pipe(v.number(), v.integer()) })),
          totalRooms: v.pipe(v.number(), v.integer()),
          totalChannels: v.pipe(v.number(), v.integer()),
          totalPrivateGroups: v.pipe(v.number(), v.integer()),
          totalDirect: v.pipe(v.number(), v.integer()),
          totalLivechat: v.pipe(v.number(), v.integer()),
          totalDiscussions: v.pipe(v.number(), v.integer()),
          totalThreads: v.pipe(v.number(), v.integer()),
          totalLivechatVisitors: v.pipe(v.number(), v.integer()),
          totalLivechatAgents: v.pipe(v.number(), v.integer()),
          totalLivechatManagers: v.pipe(v.number(), v.integer()),
          livechatEnabled: v.boolean(),
          isDepartmentRemovalEnabled: v.boolean(),
          omnichannelSources: v.array(v.partial(v.object({}))),
          totalLivechatRoomsWithDepartment: v.pipe(v.number(), v.integer()),
          departments: v.pipe(v.number(), v.integer()),
          totalTriggers: v.pipe(v.number(), v.integer()),
          archivedDepartments: v.pipe(v.number(), v.integer()),
          totalCustomFields: v.pipe(v.number(), v.integer()),
          totalLivechatPublicCustomFields: v.pipe(v.number(), v.integer()),
          livechatAutomaticForwardingUnansweredChats: v.boolean(),
          routingAlgorithm: v.string(),
          onHoldEnabled: v.string(),
          lastChattedAgentPreferred: v.string(),
          assignNewConversationsToContactManager: v.string(),
          visitorAbandonment: v.string(),
          emailInboxes: v.pipe(v.number(), v.integer()),
          BusinessHours: v.partial(
            v.object({ total: v.pipe(v.number(), v.integer()), strategy: v.string() }),
          ),
          chatsOnHold: v.pipe(v.number(), v.integer()),
          uniqueContactsOfLastMonth: v.partial(
            v.object({
              contactsCount: v.pipe(v.number(), v.integer()),
              conversationsCount: v.pipe(v.number(), v.integer()),
              sources: v.array(v.partial(v.object({}))),
            }),
          ),
          omnichannelContactsBySource: v.partial(
            v.object({
              contactsCount: v.pipe(v.number(), v.integer()),
              conversationsCount: v.pipe(v.number(), v.integer()),
              sources: v.array(v.partial(v.object({}))),
            }),
          ),
          totalChannelMessages: v.pipe(v.number(), v.integer()),
          uniqueContactsOfYesterday: v.partial(
            v.object({
              contactsCount: v.pipe(v.number(), v.integer()),
              conversationsCount: v.pipe(v.number(), v.integer()),
              sources: v.array(v.partial(v.object({}))),
            }),
          ),
          uniqueContactsOfLastWeek: v.partial(
            v.object({
              contactsCount: v.pipe(v.number(), v.integer()),
              conversationsCount: v.pipe(v.number(), v.integer()),
              sources: v.array(v.partial(v.object({}))),
            }),
          ),
          totalPrivateGroupMessages: v.pipe(v.number(), v.integer()),
          totalDiscussionsMessages: v.pipe(v.number(), v.integer()),
          totalDirectMessages: v.pipe(v.number(), v.integer()),
          totalLivechatMessages: v.pipe(v.number(), v.integer()),
          totalMessages: v.pipe(v.number(), v.integer()),
          lastLogin: v.string(),
          lastMessageSentAt: v.string(),
          lastSeenSubscription: v.string(),
          os: v.partial(
            v.object({
              type: v.string(),
              platform: v.string(),
              arch: v.string(),
              release: v.string(),
              uptime: v.number(),
              loadavg: v.array(v.number()),
              totalmem: v.pipe(v.number(), v.integer()),
              freemem: v.pipe(v.number(), v.integer()),
              cpus: v.array(
                v.partial(
                  v.object({
                    model: v.string(),
                    speed: v.pipe(v.number(), v.integer()),
                    times: v.partial(
                      v.object({
                        user: v.pipe(v.number(), v.integer()),
                        nice: v.pipe(v.number(), v.integer()),
                        sys: v.pipe(v.number(), v.integer()),
                        idle: v.pipe(v.number(), v.integer()),
                        irq: v.pipe(v.number(), v.integer()),
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          process: v.partial(
            v.object({
              nodeVersion: v.string(),
              pid: v.pipe(v.number(), v.integer()),
              uptime: v.number(),
            }),
          ),
          deploy: v.partial(v.object({ method: v.string(), platform: v.string() })),
          fips: v.boolean(),
          readReceiptsEnabled: v.boolean(),
          readReceiptsDetailed: v.boolean(),
          enterpriseReady: v.boolean(),
          fileStoreType: v.string(),
          uploadsTotal: v.pipe(v.number(), v.integer()),
          uploadsTotalSize: v.pipe(v.number(), v.integer()),
          migration: v.partial(
            v.object({
              _id: v.string(),
              _updatedAt: v.string(),
              locked: v.boolean(),
              version: v.pipe(v.number(), v.integer()),
            }),
          ),
          instanceCount: v.pipe(v.number(), v.integer()),
          msEnabled: v.boolean(),
          oplogEnabled: v.boolean(),
          mongoVersion: v.string(),
          mongoStorageEngine: v.string(),
          apps: v.partial(
            v.object({
              engineVersion: v.string(),
              totalInstalled: v.pipe(v.number(), v.integer()),
              totalActive: v.pipe(v.number(), v.integer()),
              totalFailed: v.pipe(v.number(), v.integer()),
              totalPrivateApps: v.pipe(v.number(), v.integer()),
              totalPrivateAppsEnabled: v.pipe(v.number(), v.integer()),
            }),
          ),
          uniqueUsersOfYesterday: v.partial(
            v.object({
              year: v.pipe(v.number(), v.integer()),
              month: v.pipe(v.number(), v.integer()),
              day: v.pipe(v.number(), v.integer()),
              data: v.array(v.partial(v.object({}))),
            }),
          ),
          uniqueDevicesOfYesterday: v.partial(
            v.object({
              year: v.pipe(v.number(), v.integer()),
              month: v.pipe(v.number(), v.integer()),
              day: v.pipe(v.number(), v.integer()),
              data: v.array(v.partial(v.object({}))),
            }),
          ),
          uniqueUsersOfLastMonth: v.partial(
            v.object({
              year: v.pipe(v.number(), v.integer()),
              month: v.pipe(v.number(), v.integer()),
              day: v.pipe(v.number(), v.integer()),
              data: v.array(v.partial(v.object({}))),
            }),
          ),
          uniqueUsersOfLastWeek: v.partial(
            v.object({
              year: v.pipe(v.number(), v.integer()),
              month: v.pipe(v.number(), v.integer()),
              day: v.pipe(v.number(), v.integer()),
              data: v.array(v.partial(v.object({}))),
            }),
          ),
          uniqueOSOfYesterday: v.partial(
            v.object({
              year: v.pipe(v.number(), v.integer()),
              month: v.pipe(v.number(), v.integer()),
              day: v.pipe(v.number(), v.integer()),
              data: v.array(v.partial(v.object({}))),
            }),
          ),
          uniqueDevicesOfLastMonth: v.partial(
            v.object({
              year: v.pipe(v.number(), v.integer()),
              month: v.pipe(v.number(), v.integer()),
              day: v.pipe(v.number(), v.integer()),
              data: v.array(v.partial(v.object({}))),
            }),
          ),
          uniqueOSOfLastMonth: v.partial(
            v.object({
              year: v.pipe(v.number(), v.integer()),
              month: v.pipe(v.number(), v.integer()),
              day: v.pipe(v.number(), v.integer()),
              data: v.array(v.partial(v.object({}))),
            }),
          ),
          uniqueDevicesOfLastWeek: v.partial(
            v.object({
              year: v.pipe(v.number(), v.integer()),
              month: v.pipe(v.number(), v.integer()),
              day: v.pipe(v.number(), v.integer()),
              data: v.array(v.partial(v.object({}))),
            }),
          ),
          uniqueOSOfLastWeek: v.partial(
            v.object({
              year: v.pipe(v.number(), v.integer()),
              month: v.pipe(v.number(), v.integer()),
              day: v.pipe(v.number(), v.integer()),
              data: v.array(v.partial(v.object({}))),
            }),
          ),
          services: v.partial(
            v.object({
              ldap: v.partial(
                v.object({
                  users: v.pipe(v.number(), v.integer()),
                  enabled: v.boolean(),
                  loginFallback: v.boolean(),
                  encryption: v.string(),
                  mergeUsers: v.boolean(),
                  syncRoles: v.string(),
                  syncRolesAutoRemove: v.string(),
                  syncData: v.string(),
                  syncChannels: v.string(),
                  syncAvatar: v.boolean(),
                  groupFilter: v.boolean(),
                  backgroundSync: v.partial(
                    v.object({
                      enabled: v.string(),
                      interval: v.string(),
                      newUsers: v.string(),
                      existingUsers: v.string(),
                    }),
                  ),
                  ee: v.partial(
                    v.object({
                      syncActiveState: v.string(),
                      syncTeams: v.string(),
                      syncRoles: v.string(),
                    }),
                  ),
                }),
              ),
              saml: v.partial(
                v.object({
                  enabled: v.string(),
                  users: v.pipe(v.number(), v.integer()),
                  signatureValidationType: v.string(),
                  generateUsername: v.string(),
                  updateSubscriptionsOnLogin: v.string(),
                  syncRoles: v.string(),
                  userDataCustomFieldMap: v.boolean(),
                }),
              ),
              cas: v.partial(
                v.object({
                  enabled: v.boolean(),
                  users: v.pipe(v.number(), v.integer()),
                  allowUserCreation: v.boolean(),
                  alwaysSyncUserData: v.boolean(),
                }),
              ),
              oauth: v.partial(
                v.object({
                  apple: v.partial(
                    v.object({ enabled: v.boolean(), users: v.pipe(v.number(), v.integer()) }),
                  ),
                  github: v.partial(
                    v.object({ enabled: v.boolean(), users: v.pipe(v.number(), v.integer()) }),
                  ),
                  gitlab: v.partial(
                    v.object({ enabled: v.boolean(), users: v.pipe(v.number(), v.integer()) }),
                  ),
                  google: v.partial(
                    v.object({ enabled: v.boolean(), users: v.pipe(v.number(), v.integer()) }),
                  ),
                  nextcloud: v.partial(
                    v.object({ enabled: v.boolean(), users: v.pipe(v.number(), v.integer()) }),
                  ),
                  custom: v.partial(v.object({})),
                }),
              ),
            }),
          ),
          importer: v.partial(
            v.object({
              totalCSVImportedUsers: v.pipe(v.number(), v.integer()),
              totalHipchatEnterpriseImportedUsers: v.pipe(v.number(), v.integer()),
              totalSlackImportedUsers: v.pipe(v.number(), v.integer()),
              totalSlackUsersImportedUsers: v.pipe(v.number(), v.integer()),
            }),
          ),
          videoConf: v.partial(
            v.object({
              videoConference: v.partial(
                v.object({
                  started: v.pipe(v.number(), v.integer()),
                  ended: v.pipe(v.number(), v.integer()),
                }),
              ),
              direct: v.partial(
                v.object({
                  calling: v.pipe(v.number(), v.integer()),
                  started: v.pipe(v.number(), v.integer()),
                  ended: v.pipe(v.number(), v.integer()),
                }),
              ),
              livechat: v.partial(
                v.object({
                  started: v.pipe(v.number(), v.integer()),
                  ended: v.pipe(v.number(), v.integer()),
                }),
              ),
              settings: v.partial(
                v.object({
                  provider: v.string(),
                  dms: v.string(),
                  channels: v.string(),
                  groups: v.string(),
                  teams: v.string(),
                }),
              ),
            }),
          ),
          contactVerification: v.partial(
            v.object({
              totalContacts: v.pipe(v.number(), v.integer()),
              totalUnknownContacts: v.pipe(v.number(), v.integer()),
              totalMergedContacts: v.string(),
              totalConflicts: v.pipe(v.number(), v.integer()),
              totalResolvedConflicts: v.string(),
              totalBlockedContacts: v.pipe(v.number(), v.integer()),
              totalPartiallyBlockedContacts: v.pipe(v.number(), v.integer()),
              totalFullyBlockedContacts: v.pipe(v.number(), v.integer()),
              totalVerifiedContacts: v.pipe(v.number(), v.integer()),
              avgChannelsPerContact: v.pipe(v.number(), v.integer()),
              totalContactsWithoutChannels: v.pipe(v.number(), v.integer()),
              totalImportedContacts: v.string(),
              totalUpsellViews: v.string(),
              totalUpsellClicks: v.string(),
            }),
          ),
          dashboardCount: v.pipe(v.number(), v.integer()),
          messageAuditApply: v.pipe(v.number(), v.integer()),
          messageAuditLoad: v.pipe(v.number(), v.integer()),
          joinJitsiButton: v.pipe(v.number(), v.integer()),
          slashCommandsJitsi: v.pipe(v.number(), v.integer()),
          settings: v.partial(
            v.object({
              accounts: v.partial(v.object({ account2fa: v.boolean() })),
              cannedResponses: v.partial(v.object({ cannedResponsesEnabled: v.boolean() })),
              e2ee: v.partial(
                v.object({
                  e2e: v.boolean(),
                  e2eDefaultDirectRoom: v.boolean(),
                  e2eDefaultPrivateRoom: v.boolean(),
                }),
              ),
              email: v.partial(
                v.object({
                  smtp: v.partial(
                    v.object({ smtpHost: v.string(), smtpPort: v.string(), fromEmail: v.string() }),
                  ),
                }),
              ),
              fileUpload: v.partial(v.object({ fileUploadEnable: v.boolean() })),
              general: v.partial(
                v.object({
                  apps: v.partial(
                    v.object({ frameworkDevMode: v.string(), frameworkEnable: v.string() }),
                  ),
                  nps: v.partial(v.object({ surveyEnabled: v.boolean() })),
                  update: v.partial(v.object({ updateChecker: v.boolean() })),
                }),
              ),
              liveStreamAndBroadcasting: v.partial(
                v.object({ liveStream: v.string(), broadcasting: v.string() }),
              ),
              message: v.partial(
                v.object({
                  allowEditing: v.boolean(),
                  allowDeleting: v.boolean(),
                  allowUnrecognizedSlashCommand: v.boolean(),
                  allowBadWordsFilter: v.boolean(),
                  readReceiptEnabled: v.boolean(),
                  readReceiptStoreUsers: v.boolean(),
                }),
              ),
              push: v.partial(v.object({ pushEnable: v.boolean() })),
              search: v.partial(
                v.object({
                  defaultProvider: v.partial(v.object({ globalSearchEnabled: v.string() })),
                }),
              ),
              threads: v.partial(v.object({ threadsEnabled: v.boolean() })),
              webRTC: v.partial(
                v.object({
                  webRTCEnableChannel: v.string(),
                  webRTCEnablePrivate: v.string(),
                  webRTCEnableDirect: v.string(),
                }),
              ),
            }),
          ),
          totalBroadcastRooms: v.pipe(v.number(), v.integer()),
          totalTriggeredEmails: v.pipe(v.number(), v.integer()),
          pushQueue: v.pipe(v.number(), v.integer()),
          integrations: v.partial(
            v.object({
              totalIntegrations: v.pipe(v.number(), v.integer()),
              totalIncoming: v.pipe(v.number(), v.integer()),
              totalIncomingActive: v.pipe(v.number(), v.integer()),
              totalOutgoing: v.pipe(v.number(), v.integer()),
              totalOutgoingActive: v.pipe(v.number(), v.integer()),
              totalWithScriptEnabled: v.pipe(v.number(), v.integer()),
            }),
          ),
          enterprise: v.partial(
            v.object({
              modules: v.array(v.string()),
              tags: v.array(v.string()),
              seatRequests: v.pipe(v.number(), v.integer()),
              livechatTags: v.pipe(v.number(), v.integer()),
              cannedResponses: v.pipe(v.number(), v.integer()),
              slas: v.pipe(v.number(), v.integer()),
              omnichannelRoomsWithPriorities: v.pipe(v.number(), v.integer()),
              omnichannelRoomsWithSlas: v.pipe(v.number(), v.integer()),
              businessUnits: v.pipe(v.number(), v.integer()),
              omnichannelPdfTranscriptSucceeded: v.pipe(v.number(), v.integer()),
              livechatMonitors: v.pipe(v.number(), v.integer()),
            }),
          ),
          teams: v.partial(
            v.object({
              totalTeams: v.pipe(v.number(), v.integer()),
              totalRoomsInsideTeams: v.pipe(v.number(), v.integer()),
              totalDefaultRoomsInsideTeams: v.pipe(v.number(), v.integer()),
            }),
          ),
          totalRoomsWithStarred: v.pipe(v.number(), v.integer()),
          totalRoomsWithPinned: v.pipe(v.number(), v.integer()),
          totalUserTOTP: v.pipe(v.number(), v.integer()),
          totalUserEmail2fa: v.pipe(v.number(), v.integer()),
          totalPinned: v.pipe(v.number(), v.integer()),
          totalStarred: v.pipe(v.number(), v.integer()),
          totalLinkInvitation: v.pipe(v.number(), v.integer()),
          totalLinkInvitationUses: v.pipe(v.number(), v.integer()),
          totalEmailInvitation: v.pipe(v.number(), v.integer()),
          totalE2ERooms: v.pipe(v.number(), v.integer()),
          logoChange: v.boolean(),
          showHomeButton: v.boolean(),
          totalEncryptedMessages: v.pipe(v.number(), v.integer()),
          totalManuallyAddedUsers: v.pipe(v.number(), v.integer()),
          totalSubscriptionRoles: v.pipe(v.number(), v.integer()),
          totalUserRoles: v.pipe(v.number(), v.integer()),
          totalCustomRoles: v.pipe(v.number(), v.integer()),
          totalWebRTCCalls: v.string(),
          uncaughtExceptionsCount: v.pipe(v.number(), v.integer()),
          push: v.pipe(v.number(), v.integer()),
          pushSecured: v.boolean(),
          homeTitleChanged: v.boolean(),
          homeBodyChanged: v.boolean(),
          customCSSChanged: v.boolean(),
          onLogoutCustomScriptChanged: v.boolean(),
          loggedOutCustomScriptChanged: v.boolean(),
          loggedInCustomScriptChanged: v.boolean(),
          dailyPeakConnections: v.pipe(v.number(), v.integer()),
          maxMonthlyPeakConnections: v.pipe(v.number(), v.integer()),
          matrixFederation: v.partial(
            v.object({
              enabled: v.boolean(),
              maximumSizeOfPublicRoomsUsers: v.boolean(),
              biggestRoom: v.string(),
              smallestRoom: v.string(),
              amountOfExternalUsers: v.pipe(v.number(), v.integer()),
              amountOfFederatedRooms: v.pipe(v.number(), v.integer()),
              externalConnectedServers: v.partial(
                v.object({
                  quantity: v.pipe(v.number(), v.integer()),
                  servers: v.array(v.partial(v.object({}))),
                }),
              ),
            }),
          ),
          createdAt: v.string(),
          _updatedAt: v.string(),
          statsToken: v.string(),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        params: v.pipe(
          v.array(
            v.object({
              eventName: v.pipe(
                v.picklist(['slashCommandsStats', 'updateCounter']),
                v.description('The event type. Either `slashCommandsStats` or `updateCounter`.'),
                v.metadata({ examples: ['slashCommandsStats'] }),
              ),
              timestamp: v.optional(
                v.pipe(
                  v.number(),
                  v.description(
                    'The time the event happened, as a Unix timestamp in milliseconds.',
                  ),
                  v.metadata({ examples: [1759920000000] }),
                ),
              ),
              command: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "The slash command that was run, without the leading `/`. Use with the `slashCommandsStats` event.\nThe `jitsi` command increases the `Jitsi_Start_SlashCommands_Count` setting by 1. Other commands return a success response but don't change any counter.",
                  ),
                  v.metadata({ examples: ['jitsi'] }),
                ),
              ),
              settingsId: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'The ID of the counter setting to increase by 1. Use with the `updateCounter` event.',
                  ),
                  v.metadata({ examples: ['Engagement_Dashboard_Load_Count'] }),
                ),
              ),
            }),
          ),
          v.description('The list of telemetry events to send. Each event is an object.'),
          v.metadata({ examples: [[{ eventName: 'slashCommandsStats', command: 'jitsi' }]] }),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() }))),
  getApiV1EngagementDashboardUsersNewUsers: oc
    .route({
      method: 'GET',
      path: '/api/v1/engagement-dashboard/users/new-users',
      tags: ['Users Engagement'],
      summary: 'Get New Users',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nRetrieve the metrics of newly registered users during a specific period.\n\nPermission required: `view-engagement-dashboard`\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.1.0            | Unknown query parameters return `400`. Validation error messages changed. |\n|3.1.0            | Added       |',
    })
    .input(v.object({ start: v.string(), end: v.string() }))
    .output(
      v.partial(
        v.object({
          days: v.array(
            v.partial(v.object({ day: v.string(), users: v.pipe(v.number(), v.integer()) })),
          ),
          period: v.partial(
            v.object({
              count: v.pipe(v.number(), v.integer()),
              variation: v.pipe(v.number(), v.integer()),
            }),
          ),
          yesterday: v.partial(
            v.object({
              count: v.pipe(v.number(), v.integer()),
              variation: v.pipe(v.number(), v.integer()),
            }),
          ),
          success: v.boolean(),
        }),
      ),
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
    .input(v.object({ start: v.string(), end: v.string() }))
    .output(
      v.partial(
        v.object({
          month: v.array(
            v.partial(
              v.object({
                usersList: v.array(v.string()),
                users: v.pipe(v.number(), v.integer()),
                day: v.pipe(v.number(), v.integer()),
                month: v.pipe(v.number(), v.integer()),
                year: v.pipe(v.number(), v.integer()),
              }),
            ),
          ),
          success: v.boolean(),
        }),
      ),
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
    .input(v.object({ start: v.string(), end: v.string() }))
    .output(
      v.partial(
        v.object({
          week: v.array(
            v.partial(
              v.object({
                users: v.pipe(v.number(), v.integer()),
                hour: v.pipe(v.number(), v.integer()),
                day: v.pipe(v.number(), v.integer()),
                month: v.pipe(v.number(), v.integer()),
                year: v.pipe(v.number(), v.integer()),
              }),
            ),
          ),
          success: v.boolean(),
        }),
      ),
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
    .input(v.object({ start: v.string() }))
    .output(
      v.partial(
        v.object({
          hours: v.array(
            v.partial(
              v.object({
                users: v.pipe(v.number(), v.integer()),
                hour: v.pipe(v.number(), v.integer()),
              }),
            ),
          ),
          success: v.boolean(),
        }),
      ),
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
    .input(v.object({ start: v.string() }))
    .output(
      v.partial(
        v.object({
          month: v.array(
            v.partial(
              v.object({
                users: v.pipe(v.number(), v.integer()),
                day: v.pipe(v.number(), v.integer()),
                month: v.pipe(v.number(), v.integer()),
                year: v.pipe(v.number(), v.integer()),
              }),
            ),
          ),
          success: v.boolean(),
        }),
      ),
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
    .input(v.object({ start: v.string(), end: v.string() }))
    .output(
      v.partial(
        v.object({
          days: v.array(
            v.partial(v.object({ day: v.string(), messages: v.pipe(v.number(), v.integer()) })),
          ),
          period: v.partial(
            v.object({
              count: v.pipe(v.number(), v.integer()),
              variation: v.pipe(v.number(), v.integer()),
            }),
          ),
          yesterday: v.partial(
            v.object({
              count: v.pipe(v.number(), v.integer()),
              variation: v.pipe(v.number(), v.integer()),
            }),
          ),
          success: v.boolean(),
        }),
      ),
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
    .input(v.object({ start: v.string(), end: v.string() }))
    .output(
      v.partial(
        v.object({
          origins: v.array(
            v.partial(v.object({ messages: v.pipe(v.number(), v.integer()), t: v.string() })),
          ),
          success: v.boolean(),
        }),
      ),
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
    .input(v.object({ start: v.string(), end: v.string() }))
    .output(
      v.partial(
        v.object({
          channels: v.array(
            v.partial(
              v.object({
                messages: v.pipe(v.number(), v.integer()),
                t: v.string(),
                name: v.string(),
                usernames: v.array(v.object({})),
              }),
            ),
          ),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        start: v.string(),
        end: v.string(),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          channels: v.array(
            v.partial(
              v.object({
                room: v.partial(
                  v.object({
                    _id: v.string(),
                    name: v.string(),
                    ts: v.string(),
                    t: v.string(),
                    _updatedAt: v.string(),
                  }),
                ),
                messages: v.pipe(v.number(), v.integer()),
                lastWeekMessages: v.pipe(v.number(), v.integer()),
                diffFromLastWeek: v.pipe(v.number(), v.integer()),
              }),
            ),
          ),
          total: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          count: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
    ),
}
