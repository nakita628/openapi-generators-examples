import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1StatisticsList: t.procedure
    .input(
      v.partial(
        v.object({
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          sort: v.any(),
        }),
      ),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Statistics: t.procedure
    .input(v.partial(v.object({ refresh: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })))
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1StatisticsTelemetry: t.procedure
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
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EngagementDashboardUsersNewUsers: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EngagementDashboardUsersActiveUsers: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EngagementDashboardUsersUsersByTimeOfTheDayInAWeek: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EngagementDashboardUsersChatBusierHourlyData: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EngagementDashboardUsersChatBusierWeeklyData: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EngagementDashboardMessagesMessagesSent: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EngagementDashboardMessagesOrigin: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EngagementDashboardMessagesTopFivePopularChannels: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EngagementDashboardChannelsList: t.procedure
    .input(
      v.object({
        start: v.string(),
        end: v.string(),
        count: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
