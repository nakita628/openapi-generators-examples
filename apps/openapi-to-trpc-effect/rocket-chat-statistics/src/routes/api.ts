import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1StatisticsList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          statistics: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                _id: Schema.optionalKey(Schema.String),
                wizard: Schema.optionalKey(
                  Schema.Struct({
                    organizationType: Schema.optionalKey(Schema.String),
                    industry: Schema.optionalKey(Schema.String),
                    size: Schema.optionalKey(Schema.String),
                    country: Schema.optionalKey(Schema.String),
                    language: Schema.optionalKey(Schema.String),
                    serverType: Schema.optionalKey(Schema.String),
                    registerServer: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
                uniqueId: Schema.optionalKey(Schema.String),
                installedAt: Schema.optionalKey(Schema.String),
                deploymentFingerprintHash: Schema.optionalKey(Schema.String),
                deploymentFingerprintVerified: Schema.optionalKey(Schema.Boolean),
                version: Schema.optionalKey(Schema.String),
                tag: Schema.optionalKey(Schema.String),
                branch: Schema.optionalKey(Schema.String),
                totalUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                activeUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                activeGuests: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                nonActiveUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                appUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                onlineUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                awayUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                busyUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                totalConnectedUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                offlineUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                userLanguages: Schema.optionalKey(
                  Schema.Struct({ none: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
                ),
                totalRooms: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                totalChannels: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                totalPrivateGroups: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                totalDirect: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                totalLivechat: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                totalDiscussions: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                totalThreads: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                totalLivechatVisitors: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                totalLivechatAgents: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                totalLivechatManagers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                livechatEnabled: Schema.optionalKey(Schema.Boolean),
                isDepartmentRemovalEnabled: Schema.optionalKey(Schema.Boolean),
                omnichannelSources: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                totalLivechatRoomsWithDepartment: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()),
                ),
                departments: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                totalTriggers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                archivedDepartments: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                totalCustomFields: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                totalLivechatPublicCustomFields: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()),
                ),
                livechatAutomaticForwardingUnansweredChats: Schema.optionalKey(Schema.Boolean),
                routingAlgorithm: Schema.optionalKey(Schema.String),
                onHoldEnabled: Schema.optionalKey(Schema.String),
                lastChattedAgentPreferred: Schema.optionalKey(Schema.String),
                assignNewConversationsToContactManager: Schema.optionalKey(Schema.String),
                visitorAbandonment: Schema.optionalKey(Schema.String),
                emailInboxes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                BusinessHours: Schema.optionalKey(
                  Schema.Struct({
                    total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    strategy: Schema.optionalKey(Schema.String),
                  }),
                ),
                chatsOnHold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                uniqueContactsOfLastMonth: Schema.optionalKey(
                  Schema.Struct({
                    contactsCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    conversationsCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    sources: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                  }),
                ),
                omnichannelContactsBySource: Schema.optionalKey(
                  Schema.Struct({
                    contactsCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    conversationsCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    sources: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                  }),
                ),
                totalChannelMessages: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                uniqueContactsOfYesterday: Schema.optionalKey(
                  Schema.Struct({
                    contactsCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    conversationsCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    sources: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                  }),
                ),
                uniqueContactsOfLastWeek: Schema.optionalKey(
                  Schema.Struct({
                    contactsCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    conversationsCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    sources: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                  }),
                ),
                totalPrivateGroupMessages: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                totalDiscussionsMessages: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                totalDirectMessages: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                totalLivechatMessages: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                totalMessages: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                lastLogin: Schema.optionalKey(Schema.String),
                lastMessageSentAt: Schema.optionalKey(Schema.String),
                lastSeenSubscription: Schema.optionalKey(Schema.String),
                os: Schema.optionalKey(
                  Schema.Struct({
                    type: Schema.optionalKey(Schema.String),
                    platform: Schema.optionalKey(Schema.String),
                    arch: Schema.optionalKey(Schema.String),
                    release: Schema.optionalKey(Schema.String),
                    uptime: Schema.optionalKey(Schema.Number),
                    loadavg: Schema.optionalKey(Schema.Array(Schema.Number)),
                    totalmem: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    freemem: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    cpus: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          model: Schema.optionalKey(Schema.String),
                          speed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          times: Schema.optionalKey(
                            Schema.Struct({
                              user: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              nice: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              sys: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              idle: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              irq: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
                process: Schema.optionalKey(
                  Schema.Struct({
                    nodeVersion: Schema.optionalKey(Schema.String),
                    pid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    uptime: Schema.optionalKey(Schema.Number),
                  }),
                ),
                deploy: Schema.optionalKey(
                  Schema.Struct({
                    method: Schema.optionalKey(Schema.String),
                    platform: Schema.optionalKey(Schema.String),
                  }),
                ),
                fips: Schema.optionalKey(Schema.Boolean),
                readReceiptsEnabled: Schema.optionalKey(Schema.Boolean),
                readReceiptsDetailed: Schema.optionalKey(Schema.Boolean),
                enterpriseReady: Schema.optionalKey(Schema.Boolean),
                fileStoreType: Schema.optionalKey(Schema.String),
                uploadsTotal: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                uploadsTotalSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                migration: Schema.optionalKey(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    _updatedAt: Schema.optionalKey(Schema.String),
                    locked: Schema.optionalKey(Schema.Boolean),
                    version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  }),
                ),
                instanceCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                msEnabled: Schema.optionalKey(Schema.Boolean),
                oplogEnabled: Schema.optionalKey(Schema.Boolean),
                mongoVersion: Schema.optionalKey(Schema.String),
                mongoStorageEngine: Schema.optionalKey(Schema.String),
                apps: Schema.optionalKey(
                  Schema.Struct({
                    engineVersion: Schema.optionalKey(Schema.String),
                    totalInstalled: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    totalActive: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    totalFailed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    totalPrivateApps: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    totalPrivateAppsEnabled: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()),
                    ),
                  }),
                ),
                uniqueUsersOfYesterday: Schema.optionalKey(
                  Schema.Struct({
                    year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    data: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                  }),
                ),
                uniqueDevicesOfYesterday: Schema.optionalKey(
                  Schema.Struct({
                    year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    data: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                  }),
                ),
                uniqueUsersOfLastMonth: Schema.optionalKey(
                  Schema.Struct({
                    year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    data: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                  }),
                ),
                uniqueUsersOfLastWeek: Schema.optionalKey(
                  Schema.Struct({
                    year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    data: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                  }),
                ),
                uniqueOSOfYesterday: Schema.optionalKey(
                  Schema.Struct({
                    year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    data: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                  }),
                ),
                uniqueDevicesOfLastMonth: Schema.optionalKey(
                  Schema.Struct({
                    year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    data: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                  }),
                ),
                uniqueOSOfLastMonth: Schema.optionalKey(
                  Schema.Struct({
                    year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    data: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                  }),
                ),
                uniqueDevicesOfLastWeek: Schema.optionalKey(
                  Schema.Struct({
                    year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    data: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                  }),
                ),
                uniqueOSOfLastWeek: Schema.optionalKey(
                  Schema.Struct({
                    year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    data: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                  }),
                ),
                services: Schema.optionalKey(
                  Schema.Struct({
                    ldap: Schema.optionalKey(
                      Schema.Struct({
                        users: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        enabled: Schema.optionalKey(Schema.Boolean),
                        loginFallback: Schema.optionalKey(Schema.Boolean),
                        encryption: Schema.optionalKey(Schema.String),
                        mergeUsers: Schema.optionalKey(Schema.Boolean),
                        syncRoles: Schema.optionalKey(Schema.String),
                        syncRolesAutoRemove: Schema.optionalKey(Schema.String),
                        syncData: Schema.optionalKey(Schema.String),
                        syncChannels: Schema.optionalKey(Schema.String),
                        syncAvatar: Schema.optionalKey(Schema.Boolean),
                        groupFilter: Schema.optionalKey(Schema.Boolean),
                        backgroundSync: Schema.optionalKey(
                          Schema.Struct({
                            enabled: Schema.optionalKey(Schema.String),
                            interval: Schema.optionalKey(Schema.String),
                            newUsers: Schema.optionalKey(Schema.String),
                            existingUsers: Schema.optionalKey(Schema.String),
                          }),
                        ),
                        ee: Schema.optionalKey(
                          Schema.Struct({
                            syncActiveState: Schema.optionalKey(Schema.String),
                            syncTeams: Schema.optionalKey(Schema.String),
                            syncRoles: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      }),
                    ),
                    saml: Schema.optionalKey(
                      Schema.Struct({
                        enabled: Schema.optionalKey(Schema.String),
                        users: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        signatureValidationType: Schema.optionalKey(Schema.String),
                        generateUsername: Schema.optionalKey(Schema.String),
                        updateSubscriptionsOnLogin: Schema.optionalKey(Schema.String),
                        syncRoles: Schema.optionalKey(Schema.String),
                        userDataCustomFieldMap: Schema.optionalKey(Schema.Boolean),
                      }),
                    ),
                    cas: Schema.optionalKey(
                      Schema.Struct({
                        enabled: Schema.optionalKey(Schema.Boolean),
                        users: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        allowUserCreation: Schema.optionalKey(Schema.Boolean),
                        alwaysSyncUserData: Schema.optionalKey(Schema.Boolean),
                      }),
                    ),
                    oauth: Schema.optionalKey(
                      Schema.Struct({
                        apple: Schema.optionalKey(
                          Schema.Struct({
                            enabled: Schema.optionalKey(Schema.Boolean),
                            users: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          }),
                        ),
                        github: Schema.optionalKey(
                          Schema.Struct({
                            enabled: Schema.optionalKey(Schema.Boolean),
                            users: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          }),
                        ),
                        gitlab: Schema.optionalKey(
                          Schema.Struct({
                            enabled: Schema.optionalKey(Schema.Boolean),
                            users: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          }),
                        ),
                        google: Schema.optionalKey(
                          Schema.Struct({
                            enabled: Schema.optionalKey(Schema.Boolean),
                            users: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          }),
                        ),
                        nextcloud: Schema.optionalKey(
                          Schema.Struct({
                            enabled: Schema.optionalKey(Schema.Boolean),
                            users: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          }),
                        ),
                        custom: Schema.optionalKey(Schema.Struct({})),
                      }),
                    ),
                  }),
                ),
                importer: Schema.optionalKey(
                  Schema.Struct({
                    totalCSVImportedUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    totalHipchatEnterpriseImportedUsers: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()),
                    ),
                    totalSlackImportedUsers: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()),
                    ),
                    totalSlackUsersImportedUsers: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()),
                    ),
                  }),
                ),
                videoConf: Schema.optionalKey(
                  Schema.Struct({
                    videoConference: Schema.optionalKey(
                      Schema.Struct({
                        started: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        ended: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      }),
                    ),
                    direct: Schema.optionalKey(
                      Schema.Struct({
                        calling: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        started: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        ended: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      }),
                    ),
                    livechat: Schema.optionalKey(
                      Schema.Struct({
                        started: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        ended: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      }),
                    ),
                    settings: Schema.optionalKey(
                      Schema.Struct({
                        provider: Schema.optionalKey(Schema.String),
                        dms: Schema.optionalKey(Schema.String),
                        channels: Schema.optionalKey(Schema.String),
                        groups: Schema.optionalKey(Schema.String),
                        teams: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  }),
                ),
                contactVerification: Schema.optionalKey(
                  Schema.Struct({
                    totalContacts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    totalUnknownContacts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    totalMergedContacts: Schema.optionalKey(Schema.String),
                    totalConflicts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    totalResolvedConflicts: Schema.optionalKey(Schema.String),
                    totalBlockedContacts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    totalPartiallyBlockedContacts: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()),
                    ),
                    totalFullyBlockedContacts: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()),
                    ),
                    totalVerifiedContacts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    avgChannelsPerContact: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    totalContactsWithoutChannels: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()),
                    ),
                    totalImportedContacts: Schema.optionalKey(Schema.String),
                    totalUpsellViews: Schema.optionalKey(Schema.String),
                    totalUpsellClicks: Schema.optionalKey(Schema.String),
                  }),
                ),
                dashboardCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                messageAuditApply: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                messageAuditLoad: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                joinJitsiButton: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                slashCommandsJitsi: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                settings: Schema.optionalKey(
                  Schema.Struct({
                    accounts: Schema.optionalKey(
                      Schema.Struct({ account2fa: Schema.optionalKey(Schema.Boolean) }),
                    ),
                    cannedResponses: Schema.optionalKey(
                      Schema.Struct({ cannedResponsesEnabled: Schema.optionalKey(Schema.Boolean) }),
                    ),
                    e2ee: Schema.optionalKey(
                      Schema.Struct({
                        e2e: Schema.optionalKey(Schema.Boolean),
                        e2eDefaultDirectRoom: Schema.optionalKey(Schema.Boolean),
                        e2eDefaultPrivateRoom: Schema.optionalKey(Schema.Boolean),
                      }),
                    ),
                    email: Schema.optionalKey(
                      Schema.Struct({
                        smtp: Schema.optionalKey(
                          Schema.Struct({
                            smtpHost: Schema.optionalKey(Schema.String),
                            smtpPort: Schema.optionalKey(Schema.String),
                            fromEmail: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      }),
                    ),
                    fileUpload: Schema.optionalKey(
                      Schema.Struct({ fileUploadEnable: Schema.optionalKey(Schema.Boolean) }),
                    ),
                    general: Schema.optionalKey(
                      Schema.Struct({
                        apps: Schema.optionalKey(
                          Schema.Struct({
                            frameworkDevMode: Schema.optionalKey(Schema.String),
                            frameworkEnable: Schema.optionalKey(Schema.String),
                          }),
                        ),
                        nps: Schema.optionalKey(
                          Schema.Struct({ surveyEnabled: Schema.optionalKey(Schema.Boolean) }),
                        ),
                        update: Schema.optionalKey(
                          Schema.Struct({ updateChecker: Schema.optionalKey(Schema.Boolean) }),
                        ),
                      }),
                    ),
                    liveStreamAndBroadcasting: Schema.optionalKey(
                      Schema.Struct({
                        liveStream: Schema.optionalKey(Schema.String),
                        broadcasting: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    message: Schema.optionalKey(
                      Schema.Struct({
                        allowEditing: Schema.optionalKey(Schema.Boolean),
                        allowDeleting: Schema.optionalKey(Schema.Boolean),
                        allowUnrecognizedSlashCommand: Schema.optionalKey(Schema.Boolean),
                        allowBadWordsFilter: Schema.optionalKey(Schema.Boolean),
                        readReceiptEnabled: Schema.optionalKey(Schema.Boolean),
                        readReceiptStoreUsers: Schema.optionalKey(Schema.Boolean),
                      }),
                    ),
                    push: Schema.optionalKey(
                      Schema.Struct({ pushEnable: Schema.optionalKey(Schema.Boolean) }),
                    ),
                    search: Schema.optionalKey(
                      Schema.Struct({
                        defaultProvider: Schema.optionalKey(
                          Schema.Struct({ globalSearchEnabled: Schema.optionalKey(Schema.String) }),
                        ),
                      }),
                    ),
                    threads: Schema.optionalKey(
                      Schema.Struct({ threadsEnabled: Schema.optionalKey(Schema.Boolean) }),
                    ),
                    webRTC: Schema.optionalKey(
                      Schema.Struct({
                        webRTCEnableChannel: Schema.optionalKey(Schema.String),
                        webRTCEnablePrivate: Schema.optionalKey(Schema.String),
                        webRTCEnableDirect: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  }),
                ),
                totalBroadcastRooms: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                totalTriggeredEmails: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                pushQueue: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                integrations: Schema.optionalKey(
                  Schema.Struct({
                    totalIntegrations: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    totalIncoming: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    totalIncomingActive: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    totalOutgoing: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    totalOutgoingActive: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    totalWithScriptEnabled: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  }),
                ),
                enterprise: Schema.optionalKey(
                  Schema.Struct({
                    modules: Schema.optionalKey(Schema.Array(Schema.String)),
                    tags: Schema.optionalKey(Schema.Array(Schema.String)),
                    seatRequests: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    livechatTags: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    cannedResponses: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    slas: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    omnichannelRoomsWithPriorities: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()),
                    ),
                    omnichannelRoomsWithSlas: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()),
                    ),
                    businessUnits: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    omnichannelPdfTranscriptSucceeded: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()),
                    ),
                    livechatMonitors: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  }),
                ),
                teams: Schema.optionalKey(
                  Schema.Struct({
                    totalTeams: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    totalRoomsInsideTeams: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    totalDefaultRoomsInsideTeams: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()),
                    ),
                  }),
                ),
                totalRoomsWithStarred: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                totalRoomsWithPinned: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                totalUserTOTP: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                totalUserEmail2fa: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                totalPinned: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                totalStarred: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                totalLinkInvitation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                totalLinkInvitationUses: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                totalEmailInvitation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                totalE2ERooms: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                logoChange: Schema.optionalKey(Schema.Boolean),
                showHomeButton: Schema.optionalKey(Schema.Boolean),
                totalEncryptedMessages: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                totalManuallyAddedUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                totalSubscriptionRoles: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                totalUserRoles: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                totalCustomRoles: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                totalWebRTCCalls: Schema.optionalKey(Schema.String),
                uncaughtExceptionsCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                push: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                pushSecured: Schema.optionalKey(Schema.Boolean),
                homeTitleChanged: Schema.optionalKey(Schema.Boolean),
                homeBodyChanged: Schema.optionalKey(Schema.Boolean),
                customCSSChanged: Schema.optionalKey(Schema.Boolean),
                onLogoutCustomScriptChanged: Schema.optionalKey(Schema.Boolean),
                loggedOutCustomScriptChanged: Schema.optionalKey(Schema.Boolean),
                loggedInCustomScriptChanged: Schema.optionalKey(Schema.Boolean),
                dailyPeakConnections: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                maxMonthlyPeakConnections: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                matrixFederation: Schema.optionalKey(
                  Schema.Struct({
                    enabled: Schema.optionalKey(Schema.Boolean),
                    maximumSizeOfPublicRoomsUsers: Schema.optionalKey(Schema.Boolean),
                    biggestRoom: Schema.optionalKey(Schema.String),
                    smallestRoom: Schema.optionalKey(Schema.String),
                    amountOfExternalUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    amountOfFederatedRooms: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    externalConnectedServers: Schema.optionalKey(
                      Schema.Struct({
                        quantity: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        servers: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                      }),
                    ),
                  }),
                ),
                createdAt: Schema.optionalKey(Schema.String),
                _updatedAt: Schema.optionalKey(Schema.String),
                statsToken: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Statistics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          refresh: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _id: Schema.optionalKey(Schema.String),
          wizard: Schema.optionalKey(
            Schema.Struct({
              organizationType: Schema.optionalKey(Schema.String),
              industry: Schema.optionalKey(Schema.String),
              size: Schema.optionalKey(Schema.String),
              country: Schema.optionalKey(Schema.String),
              language: Schema.optionalKey(Schema.String),
              serverType: Schema.optionalKey(Schema.String),
              registerServer: Schema.optionalKey(Schema.Boolean),
            }),
          ),
          uniqueId: Schema.optionalKey(Schema.String),
          installedAt: Schema.optionalKey(Schema.String),
          deploymentFingerprintHash: Schema.optionalKey(Schema.String),
          deploymentFingerprintVerified: Schema.optionalKey(Schema.Boolean),
          version: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          branch: Schema.optionalKey(Schema.String),
          totalUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          activeUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          activeGuests: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          nonActiveUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          appUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          onlineUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          awayUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          busyUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          totalConnectedUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offlineUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          userLanguages: Schema.optionalKey(
            Schema.Struct({ none: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
          ),
          totalRooms: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          totalChannels: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          totalPrivateGroups: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          totalDirect: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          totalLivechat: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          totalDiscussions: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          totalThreads: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          totalLivechatVisitors: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          totalLivechatAgents: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          totalLivechatManagers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          livechatEnabled: Schema.optionalKey(Schema.Boolean),
          isDepartmentRemovalEnabled: Schema.optionalKey(Schema.Boolean),
          omnichannelSources: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          totalLivechatRoomsWithDepartment: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          departments: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          totalTriggers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          archivedDepartments: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          totalCustomFields: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          totalLivechatPublicCustomFields: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          livechatAutomaticForwardingUnansweredChats: Schema.optionalKey(Schema.Boolean),
          routingAlgorithm: Schema.optionalKey(Schema.String),
          onHoldEnabled: Schema.optionalKey(Schema.String),
          lastChattedAgentPreferred: Schema.optionalKey(Schema.String),
          assignNewConversationsToContactManager: Schema.optionalKey(Schema.String),
          visitorAbandonment: Schema.optionalKey(Schema.String),
          emailInboxes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          BusinessHours: Schema.optionalKey(
            Schema.Struct({
              total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              strategy: Schema.optionalKey(Schema.String),
            }),
          ),
          chatsOnHold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          uniqueContactsOfLastMonth: Schema.optionalKey(
            Schema.Struct({
              contactsCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              conversationsCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              sources: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            }),
          ),
          omnichannelContactsBySource: Schema.optionalKey(
            Schema.Struct({
              contactsCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              conversationsCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              sources: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            }),
          ),
          totalChannelMessages: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          uniqueContactsOfYesterday: Schema.optionalKey(
            Schema.Struct({
              contactsCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              conversationsCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              sources: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            }),
          ),
          uniqueContactsOfLastWeek: Schema.optionalKey(
            Schema.Struct({
              contactsCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              conversationsCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              sources: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            }),
          ),
          totalPrivateGroupMessages: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          totalDiscussionsMessages: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          totalDirectMessages: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          totalLivechatMessages: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          totalMessages: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          lastLogin: Schema.optionalKey(Schema.String),
          lastMessageSentAt: Schema.optionalKey(Schema.String),
          lastSeenSubscription: Schema.optionalKey(Schema.String),
          os: Schema.optionalKey(
            Schema.Struct({
              type: Schema.optionalKey(Schema.String),
              platform: Schema.optionalKey(Schema.String),
              arch: Schema.optionalKey(Schema.String),
              release: Schema.optionalKey(Schema.String),
              uptime: Schema.optionalKey(Schema.Number),
              loadavg: Schema.optionalKey(Schema.Array(Schema.Number)),
              totalmem: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              freemem: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              cpus: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    model: Schema.optionalKey(Schema.String),
                    speed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    times: Schema.optionalKey(
                      Schema.Struct({
                        user: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        nice: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        sys: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        idle: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        irq: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          process: Schema.optionalKey(
            Schema.Struct({
              nodeVersion: Schema.optionalKey(Schema.String),
              pid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              uptime: Schema.optionalKey(Schema.Number),
            }),
          ),
          deploy: Schema.optionalKey(
            Schema.Struct({
              method: Schema.optionalKey(Schema.String),
              platform: Schema.optionalKey(Schema.String),
            }),
          ),
          fips: Schema.optionalKey(Schema.Boolean),
          readReceiptsEnabled: Schema.optionalKey(Schema.Boolean),
          readReceiptsDetailed: Schema.optionalKey(Schema.Boolean),
          enterpriseReady: Schema.optionalKey(Schema.Boolean),
          fileStoreType: Schema.optionalKey(Schema.String),
          uploadsTotal: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          uploadsTotalSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          migration: Schema.optionalKey(
            Schema.Struct({
              _id: Schema.optionalKey(Schema.String),
              _updatedAt: Schema.optionalKey(Schema.String),
              locked: Schema.optionalKey(Schema.Boolean),
              version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ),
          instanceCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          msEnabled: Schema.optionalKey(Schema.Boolean),
          oplogEnabled: Schema.optionalKey(Schema.Boolean),
          mongoVersion: Schema.optionalKey(Schema.String),
          mongoStorageEngine: Schema.optionalKey(Schema.String),
          apps: Schema.optionalKey(
            Schema.Struct({
              engineVersion: Schema.optionalKey(Schema.String),
              totalInstalled: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              totalActive: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              totalFailed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              totalPrivateApps: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              totalPrivateAppsEnabled: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ),
          uniqueUsersOfYesterday: Schema.optionalKey(
            Schema.Struct({
              year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              data: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            }),
          ),
          uniqueDevicesOfYesterday: Schema.optionalKey(
            Schema.Struct({
              year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              data: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            }),
          ),
          uniqueUsersOfLastMonth: Schema.optionalKey(
            Schema.Struct({
              year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              data: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            }),
          ),
          uniqueUsersOfLastWeek: Schema.optionalKey(
            Schema.Struct({
              year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              data: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            }),
          ),
          uniqueOSOfYesterday: Schema.optionalKey(
            Schema.Struct({
              year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              data: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            }),
          ),
          uniqueDevicesOfLastMonth: Schema.optionalKey(
            Schema.Struct({
              year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              data: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            }),
          ),
          uniqueOSOfLastMonth: Schema.optionalKey(
            Schema.Struct({
              year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              data: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            }),
          ),
          uniqueDevicesOfLastWeek: Schema.optionalKey(
            Schema.Struct({
              year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              data: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            }),
          ),
          uniqueOSOfLastWeek: Schema.optionalKey(
            Schema.Struct({
              year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              data: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
            }),
          ),
          services: Schema.optionalKey(
            Schema.Struct({
              ldap: Schema.optionalKey(
                Schema.Struct({
                  users: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  enabled: Schema.optionalKey(Schema.Boolean),
                  loginFallback: Schema.optionalKey(Schema.Boolean),
                  encryption: Schema.optionalKey(Schema.String),
                  mergeUsers: Schema.optionalKey(Schema.Boolean),
                  syncRoles: Schema.optionalKey(Schema.String),
                  syncRolesAutoRemove: Schema.optionalKey(Schema.String),
                  syncData: Schema.optionalKey(Schema.String),
                  syncChannels: Schema.optionalKey(Schema.String),
                  syncAvatar: Schema.optionalKey(Schema.Boolean),
                  groupFilter: Schema.optionalKey(Schema.Boolean),
                  backgroundSync: Schema.optionalKey(
                    Schema.Struct({
                      enabled: Schema.optionalKey(Schema.String),
                      interval: Schema.optionalKey(Schema.String),
                      newUsers: Schema.optionalKey(Schema.String),
                      existingUsers: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  ee: Schema.optionalKey(
                    Schema.Struct({
                      syncActiveState: Schema.optionalKey(Schema.String),
                      syncTeams: Schema.optionalKey(Schema.String),
                      syncRoles: Schema.optionalKey(Schema.String),
                    }),
                  ),
                }),
              ),
              saml: Schema.optionalKey(
                Schema.Struct({
                  enabled: Schema.optionalKey(Schema.String),
                  users: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  signatureValidationType: Schema.optionalKey(Schema.String),
                  generateUsername: Schema.optionalKey(Schema.String),
                  updateSubscriptionsOnLogin: Schema.optionalKey(Schema.String),
                  syncRoles: Schema.optionalKey(Schema.String),
                  userDataCustomFieldMap: Schema.optionalKey(Schema.Boolean),
                }),
              ),
              cas: Schema.optionalKey(
                Schema.Struct({
                  enabled: Schema.optionalKey(Schema.Boolean),
                  users: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  allowUserCreation: Schema.optionalKey(Schema.Boolean),
                  alwaysSyncUserData: Schema.optionalKey(Schema.Boolean),
                }),
              ),
              oauth: Schema.optionalKey(
                Schema.Struct({
                  apple: Schema.optionalKey(
                    Schema.Struct({
                      enabled: Schema.optionalKey(Schema.Boolean),
                      users: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    }),
                  ),
                  github: Schema.optionalKey(
                    Schema.Struct({
                      enabled: Schema.optionalKey(Schema.Boolean),
                      users: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    }),
                  ),
                  gitlab: Schema.optionalKey(
                    Schema.Struct({
                      enabled: Schema.optionalKey(Schema.Boolean),
                      users: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    }),
                  ),
                  google: Schema.optionalKey(
                    Schema.Struct({
                      enabled: Schema.optionalKey(Schema.Boolean),
                      users: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    }),
                  ),
                  nextcloud: Schema.optionalKey(
                    Schema.Struct({
                      enabled: Schema.optionalKey(Schema.Boolean),
                      users: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    }),
                  ),
                  custom: Schema.optionalKey(Schema.Struct({})),
                }),
              ),
            }),
          ),
          importer: Schema.optionalKey(
            Schema.Struct({
              totalCSVImportedUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              totalHipchatEnterpriseImportedUsers: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()),
              ),
              totalSlackImportedUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              totalSlackUsersImportedUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ),
          videoConf: Schema.optionalKey(
            Schema.Struct({
              videoConference: Schema.optionalKey(
                Schema.Struct({
                  started: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  ended: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                }),
              ),
              direct: Schema.optionalKey(
                Schema.Struct({
                  calling: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  started: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  ended: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                }),
              ),
              livechat: Schema.optionalKey(
                Schema.Struct({
                  started: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  ended: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                }),
              ),
              settings: Schema.optionalKey(
                Schema.Struct({
                  provider: Schema.optionalKey(Schema.String),
                  dms: Schema.optionalKey(Schema.String),
                  channels: Schema.optionalKey(Schema.String),
                  groups: Schema.optionalKey(Schema.String),
                  teams: Schema.optionalKey(Schema.String),
                }),
              ),
            }),
          ),
          contactVerification: Schema.optionalKey(
            Schema.Struct({
              totalContacts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              totalUnknownContacts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              totalMergedContacts: Schema.optionalKey(Schema.String),
              totalConflicts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              totalResolvedConflicts: Schema.optionalKey(Schema.String),
              totalBlockedContacts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              totalPartiallyBlockedContacts: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()),
              ),
              totalFullyBlockedContacts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              totalVerifiedContacts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              avgChannelsPerContact: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              totalContactsWithoutChannels: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              totalImportedContacts: Schema.optionalKey(Schema.String),
              totalUpsellViews: Schema.optionalKey(Schema.String),
              totalUpsellClicks: Schema.optionalKey(Schema.String),
            }),
          ),
          dashboardCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          messageAuditApply: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          messageAuditLoad: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          joinJitsiButton: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          slashCommandsJitsi: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          settings: Schema.optionalKey(
            Schema.Struct({
              accounts: Schema.optionalKey(
                Schema.Struct({ account2fa: Schema.optionalKey(Schema.Boolean) }),
              ),
              cannedResponses: Schema.optionalKey(
                Schema.Struct({ cannedResponsesEnabled: Schema.optionalKey(Schema.Boolean) }),
              ),
              e2ee: Schema.optionalKey(
                Schema.Struct({
                  e2e: Schema.optionalKey(Schema.Boolean),
                  e2eDefaultDirectRoom: Schema.optionalKey(Schema.Boolean),
                  e2eDefaultPrivateRoom: Schema.optionalKey(Schema.Boolean),
                }),
              ),
              email: Schema.optionalKey(
                Schema.Struct({
                  smtp: Schema.optionalKey(
                    Schema.Struct({
                      smtpHost: Schema.optionalKey(Schema.String),
                      smtpPort: Schema.optionalKey(Schema.String),
                      fromEmail: Schema.optionalKey(Schema.String),
                    }),
                  ),
                }),
              ),
              fileUpload: Schema.optionalKey(
                Schema.Struct({ fileUploadEnable: Schema.optionalKey(Schema.Boolean) }),
              ),
              general: Schema.optionalKey(
                Schema.Struct({
                  apps: Schema.optionalKey(
                    Schema.Struct({
                      frameworkDevMode: Schema.optionalKey(Schema.String),
                      frameworkEnable: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  nps: Schema.optionalKey(
                    Schema.Struct({ surveyEnabled: Schema.optionalKey(Schema.Boolean) }),
                  ),
                  update: Schema.optionalKey(
                    Schema.Struct({ updateChecker: Schema.optionalKey(Schema.Boolean) }),
                  ),
                }),
              ),
              liveStreamAndBroadcasting: Schema.optionalKey(
                Schema.Struct({
                  liveStream: Schema.optionalKey(Schema.String),
                  broadcasting: Schema.optionalKey(Schema.String),
                }),
              ),
              message: Schema.optionalKey(
                Schema.Struct({
                  allowEditing: Schema.optionalKey(Schema.Boolean),
                  allowDeleting: Schema.optionalKey(Schema.Boolean),
                  allowUnrecognizedSlashCommand: Schema.optionalKey(Schema.Boolean),
                  allowBadWordsFilter: Schema.optionalKey(Schema.Boolean),
                  readReceiptEnabled: Schema.optionalKey(Schema.Boolean),
                  readReceiptStoreUsers: Schema.optionalKey(Schema.Boolean),
                }),
              ),
              push: Schema.optionalKey(
                Schema.Struct({ pushEnable: Schema.optionalKey(Schema.Boolean) }),
              ),
              search: Schema.optionalKey(
                Schema.Struct({
                  defaultProvider: Schema.optionalKey(
                    Schema.Struct({ globalSearchEnabled: Schema.optionalKey(Schema.String) }),
                  ),
                }),
              ),
              threads: Schema.optionalKey(
                Schema.Struct({ threadsEnabled: Schema.optionalKey(Schema.Boolean) }),
              ),
              webRTC: Schema.optionalKey(
                Schema.Struct({
                  webRTCEnableChannel: Schema.optionalKey(Schema.String),
                  webRTCEnablePrivate: Schema.optionalKey(Schema.String),
                  webRTCEnableDirect: Schema.optionalKey(Schema.String),
                }),
              ),
            }),
          ),
          totalBroadcastRooms: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          totalTriggeredEmails: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pushQueue: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          integrations: Schema.optionalKey(
            Schema.Struct({
              totalIntegrations: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              totalIncoming: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              totalIncomingActive: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              totalOutgoing: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              totalOutgoingActive: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              totalWithScriptEnabled: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ),
          enterprise: Schema.optionalKey(
            Schema.Struct({
              modules: Schema.optionalKey(Schema.Array(Schema.String)),
              tags: Schema.optionalKey(Schema.Array(Schema.String)),
              seatRequests: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              livechatTags: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              cannedResponses: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              slas: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              omnichannelRoomsWithPriorities: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()),
              ),
              omnichannelRoomsWithSlas: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              businessUnits: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              omnichannelPdfTranscriptSucceeded: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()),
              ),
              livechatMonitors: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ),
          teams: Schema.optionalKey(
            Schema.Struct({
              totalTeams: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              totalRoomsInsideTeams: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              totalDefaultRoomsInsideTeams: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ),
          totalRoomsWithStarred: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          totalRoomsWithPinned: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          totalUserTOTP: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          totalUserEmail2fa: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          totalPinned: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          totalStarred: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          totalLinkInvitation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          totalLinkInvitationUses: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          totalEmailInvitation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          totalE2ERooms: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          logoChange: Schema.optionalKey(Schema.Boolean),
          showHomeButton: Schema.optionalKey(Schema.Boolean),
          totalEncryptedMessages: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          totalManuallyAddedUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          totalSubscriptionRoles: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          totalUserRoles: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          totalCustomRoles: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          totalWebRTCCalls: Schema.optionalKey(Schema.String),
          uncaughtExceptionsCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          push: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pushSecured: Schema.optionalKey(Schema.Boolean),
          homeTitleChanged: Schema.optionalKey(Schema.Boolean),
          homeBodyChanged: Schema.optionalKey(Schema.Boolean),
          customCSSChanged: Schema.optionalKey(Schema.Boolean),
          onLogoutCustomScriptChanged: Schema.optionalKey(Schema.Boolean),
          loggedOutCustomScriptChanged: Schema.optionalKey(Schema.Boolean),
          loggedInCustomScriptChanged: Schema.optionalKey(Schema.Boolean),
          dailyPeakConnections: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          maxMonthlyPeakConnections: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          matrixFederation: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(Schema.Boolean),
              maximumSizeOfPublicRoomsUsers: Schema.optionalKey(Schema.Boolean),
              biggestRoom: Schema.optionalKey(Schema.String),
              smallestRoom: Schema.optionalKey(Schema.String),
              amountOfExternalUsers: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              amountOfFederatedRooms: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              externalConnectedServers: Schema.optionalKey(
                Schema.Struct({
                  quantity: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  servers: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                }),
              ),
            }),
          ),
          createdAt: Schema.optionalKey(Schema.String),
          _updatedAt: Schema.optionalKey(Schema.String),
          statsToken: Schema.optionalKey(Schema.String),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1StatisticsTelemetry: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          params: Schema.Array(
            Schema.Struct({
              eventName: Schema.Literals(['slashCommandsStats', 'updateCounter']).annotate({
                description: 'The event type. Either `slashCommandsStats` or `updateCounter`.',
                jsonSchemaExamples: ['slashCommandsStats'],
              }),
              timestamp: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The time the event happened, as a Unix timestamp in milliseconds.',
                  jsonSchemaExamples: [1759920000000],
                }),
              ),
              command: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The slash command that was run, without the leading `/`. Use with the `slashCommandsStats` event.\nThe `jitsi` command increases the `Jitsi_Start_SlashCommands_Count` setting by 1. Other commands return a success response but don't change any counter.",
                  jsonSchemaExamples: ['jitsi'],
                }),
              ),
              settingsId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The ID of the counter setting to increase by 1. Use with the `updateCounter` event.',
                  jsonSchemaExamples: ['Engagement_Dashboard_Load_Count'],
                }),
              ),
            }),
          ).annotate({
            description: 'The list of telemetry events to send. Each event is an object.',
            jsonSchemaExamples: [[{ eventName: 'slashCommandsStats', command: 'jitsi' }]],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EngagementDashboardUsersNewUsers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ start: Schema.String, end: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          days: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                day: Schema.optionalKey(Schema.String),
                users: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              }),
            ),
          ),
          period: Schema.optionalKey(
            Schema.Struct({
              count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              variation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ),
          yesterday: Schema.optionalKey(
            Schema.Struct({
              count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              variation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EngagementDashboardUsersActiveUsers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ start: Schema.String, end: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          month: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                usersList: Schema.optionalKey(Schema.Array(Schema.String)),
                users: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              }),
            ),
          ),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EngagementDashboardUsersUsersByTimeOfTheDayInAWeek: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ start: Schema.String, end: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          week: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                users: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                hour: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              }),
            ),
          ),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EngagementDashboardUsersChatBusierHourlyData: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ start: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hours: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                users: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                hour: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              }),
            ),
          ),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EngagementDashboardUsersChatBusierWeeklyData: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ start: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          month: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                users: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                day: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                month: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              }),
            ),
          ),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EngagementDashboardMessagesMessagesSent: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ start: Schema.String, end: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          days: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                day: Schema.optionalKey(Schema.String),
                messages: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              }),
            ),
          ),
          period: Schema.optionalKey(
            Schema.Struct({
              count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              variation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ),
          yesterday: Schema.optionalKey(
            Schema.Struct({
              count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              variation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EngagementDashboardMessagesOrigin: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ start: Schema.String, end: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          origins: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                messages: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                t: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EngagementDashboardMessagesTopFivePopularChannels: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ start: Schema.String, end: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channels: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                messages: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                t: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
                usernames: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
              }),
            ),
          ),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1EngagementDashboardChannelsList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.String,
          end: Schema.String,
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channels: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                room: Schema.optionalKey(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    name: Schema.optionalKey(Schema.String),
                    ts: Schema.optionalKey(Schema.String),
                    t: Schema.optionalKey(Schema.String),
                    _updatedAt: Schema.optionalKey(Schema.String),
                  }),
                ),
                messages: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                lastWeekMessages: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                diffFromLastWeek: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              }),
            ),
          ),
          total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
