import { oc } from '@orpc/contract'
import * as z from 'zod'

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
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    )
    .output(
      z.object({
        statistics: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              wizard: z
                .object({
                  organizationType: z.string().exactOptional(),
                  industry: z.string().exactOptional(),
                  size: z.string().exactOptional(),
                  country: z.string().exactOptional(),
                  language: z.string().exactOptional(),
                  serverType: z.string().exactOptional(),
                  registerServer: z.boolean().exactOptional(),
                })
                .exactOptional(),
              uniqueId: z.string().exactOptional(),
              installedAt: z.string().exactOptional(),
              deploymentFingerprintHash: z.string().exactOptional(),
              deploymentFingerprintVerified: z.boolean().exactOptional(),
              version: z.string().exactOptional(),
              tag: z.string().exactOptional(),
              branch: z.string().exactOptional(),
              totalUsers: z.int().exactOptional(),
              activeUsers: z.int().exactOptional(),
              activeGuests: z.int().exactOptional(),
              nonActiveUsers: z.int().exactOptional(),
              appUsers: z.int().exactOptional(),
              onlineUsers: z.int().exactOptional(),
              awayUsers: z.int().exactOptional(),
              busyUsers: z.int().exactOptional(),
              totalConnectedUsers: z.int().exactOptional(),
              offlineUsers: z.int().exactOptional(),
              userLanguages: z.object({ none: z.int().exactOptional() }).exactOptional(),
              totalRooms: z.int().exactOptional(),
              totalChannels: z.int().exactOptional(),
              totalPrivateGroups: z.int().exactOptional(),
              totalDirect: z.int().exactOptional(),
              totalLivechat: z.int().exactOptional(),
              totalDiscussions: z.int().exactOptional(),
              totalThreads: z.int().exactOptional(),
              totalLivechatVisitors: z.int().exactOptional(),
              totalLivechatAgents: z.int().exactOptional(),
              totalLivechatManagers: z.int().exactOptional(),
              livechatEnabled: z.boolean().exactOptional(),
              isDepartmentRemovalEnabled: z.boolean().exactOptional(),
              omnichannelSources: z.array(z.object({})).exactOptional(),
              totalLivechatRoomsWithDepartment: z.int().exactOptional(),
              departments: z.int().exactOptional(),
              totalTriggers: z.int().exactOptional(),
              archivedDepartments: z.int().exactOptional(),
              totalCustomFields: z.int().exactOptional(),
              totalLivechatPublicCustomFields: z.int().exactOptional(),
              livechatAutomaticForwardingUnansweredChats: z.boolean().exactOptional(),
              routingAlgorithm: z.string().exactOptional(),
              onHoldEnabled: z.string().exactOptional(),
              lastChattedAgentPreferred: z.string().exactOptional(),
              assignNewConversationsToContactManager: z.string().exactOptional(),
              visitorAbandonment: z.string().exactOptional(),
              emailInboxes: z.int().exactOptional(),
              BusinessHours: z
                .object({ total: z.int().exactOptional(), strategy: z.string().exactOptional() })
                .exactOptional(),
              chatsOnHold: z.int().exactOptional(),
              uniqueContactsOfLastMonth: z
                .object({
                  contactsCount: z.int().exactOptional(),
                  conversationsCount: z.int().exactOptional(),
                  sources: z.array(z.object({})).exactOptional(),
                })
                .exactOptional(),
              omnichannelContactsBySource: z
                .object({
                  contactsCount: z.int().exactOptional(),
                  conversationsCount: z.int().exactOptional(),
                  sources: z.array(z.object({})).exactOptional(),
                })
                .exactOptional(),
              totalChannelMessages: z.int().exactOptional(),
              uniqueContactsOfYesterday: z
                .object({
                  contactsCount: z.int().exactOptional(),
                  conversationsCount: z.int().exactOptional(),
                  sources: z.array(z.object({})).exactOptional(),
                })
                .exactOptional(),
              uniqueContactsOfLastWeek: z
                .object({
                  contactsCount: z.int().exactOptional(),
                  conversationsCount: z.int().exactOptional(),
                  sources: z.array(z.object({})).exactOptional(),
                })
                .exactOptional(),
              totalPrivateGroupMessages: z.int().exactOptional(),
              totalDiscussionsMessages: z.int().exactOptional(),
              totalDirectMessages: z.int().exactOptional(),
              totalLivechatMessages: z.int().exactOptional(),
              totalMessages: z.int().exactOptional(),
              lastLogin: z.string().exactOptional(),
              lastMessageSentAt: z.string().exactOptional(),
              lastSeenSubscription: z.string().exactOptional(),
              os: z
                .object({
                  type: z.string().exactOptional(),
                  platform: z.string().exactOptional(),
                  arch: z.string().exactOptional(),
                  release: z.string().exactOptional(),
                  uptime: z.number().exactOptional(),
                  loadavg: z.array(z.number()).exactOptional(),
                  totalmem: z.int().exactOptional(),
                  freemem: z.int().exactOptional(),
                  cpus: z
                    .array(
                      z.object({
                        model: z.string().exactOptional(),
                        speed: z.int().exactOptional(),
                        times: z
                          .object({
                            user: z.int().exactOptional(),
                            nice: z.int().exactOptional(),
                            sys: z.int().exactOptional(),
                            idle: z.int().exactOptional(),
                            irq: z.int().exactOptional(),
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                })
                .exactOptional(),
              process: z
                .object({
                  nodeVersion: z.string().exactOptional(),
                  pid: z.int().exactOptional(),
                  uptime: z.number().exactOptional(),
                })
                .exactOptional(),
              deploy: z
                .object({
                  method: z.string().exactOptional(),
                  platform: z.string().exactOptional(),
                })
                .exactOptional(),
              fips: z.boolean().exactOptional(),
              readReceiptsEnabled: z.boolean().exactOptional(),
              readReceiptsDetailed: z.boolean().exactOptional(),
              enterpriseReady: z.boolean().exactOptional(),
              fileStoreType: z.string().exactOptional(),
              uploadsTotal: z.int().exactOptional(),
              uploadsTotalSize: z.int().exactOptional(),
              migration: z
                .object({
                  _id: z.string().exactOptional(),
                  _updatedAt: z.string().exactOptional(),
                  locked: z.boolean().exactOptional(),
                  version: z.int().exactOptional(),
                })
                .exactOptional(),
              instanceCount: z.int().exactOptional(),
              msEnabled: z.boolean().exactOptional(),
              oplogEnabled: z.boolean().exactOptional(),
              mongoVersion: z.string().exactOptional(),
              mongoStorageEngine: z.string().exactOptional(),
              apps: z
                .object({
                  engineVersion: z.string().exactOptional(),
                  totalInstalled: z.int().exactOptional(),
                  totalActive: z.int().exactOptional(),
                  totalFailed: z.int().exactOptional(),
                  totalPrivateApps: z.int().exactOptional(),
                  totalPrivateAppsEnabled: z.int().exactOptional(),
                })
                .exactOptional(),
              uniqueUsersOfYesterday: z
                .object({
                  year: z.int().exactOptional(),
                  month: z.int().exactOptional(),
                  day: z.int().exactOptional(),
                  data: z.array(z.object({})).exactOptional(),
                })
                .exactOptional(),
              uniqueDevicesOfYesterday: z
                .object({
                  year: z.int().exactOptional(),
                  month: z.int().exactOptional(),
                  day: z.int().exactOptional(),
                  data: z.array(z.object({})).exactOptional(),
                })
                .exactOptional(),
              uniqueUsersOfLastMonth: z
                .object({
                  year: z.int().exactOptional(),
                  month: z.int().exactOptional(),
                  day: z.int().exactOptional(),
                  data: z.array(z.object({})).exactOptional(),
                })
                .exactOptional(),
              uniqueUsersOfLastWeek: z
                .object({
                  year: z.int().exactOptional(),
                  month: z.int().exactOptional(),
                  day: z.int().exactOptional(),
                  data: z.array(z.object({})).exactOptional(),
                })
                .exactOptional(),
              uniqueOSOfYesterday: z
                .object({
                  year: z.int().exactOptional(),
                  month: z.int().exactOptional(),
                  day: z.int().exactOptional(),
                  data: z.array(z.object({})).exactOptional(),
                })
                .exactOptional(),
              uniqueDevicesOfLastMonth: z
                .object({
                  year: z.int().exactOptional(),
                  month: z.int().exactOptional(),
                  day: z.int().exactOptional(),
                  data: z.array(z.object({})).exactOptional(),
                })
                .exactOptional(),
              uniqueOSOfLastMonth: z
                .object({
                  year: z.int().exactOptional(),
                  month: z.int().exactOptional(),
                  day: z.int().exactOptional(),
                  data: z.array(z.object({})).exactOptional(),
                })
                .exactOptional(),
              uniqueDevicesOfLastWeek: z
                .object({
                  year: z.int().exactOptional(),
                  month: z.int().exactOptional(),
                  day: z.int().exactOptional(),
                  data: z.array(z.object({})).exactOptional(),
                })
                .exactOptional(),
              uniqueOSOfLastWeek: z
                .object({
                  year: z.int().exactOptional(),
                  month: z.int().exactOptional(),
                  day: z.int().exactOptional(),
                  data: z.array(z.object({})).exactOptional(),
                })
                .exactOptional(),
              services: z
                .object({
                  ldap: z
                    .object({
                      users: z.int().exactOptional(),
                      enabled: z.boolean().exactOptional(),
                      loginFallback: z.boolean().exactOptional(),
                      encryption: z.string().exactOptional(),
                      mergeUsers: z.boolean().exactOptional(),
                      syncRoles: z.string().exactOptional(),
                      syncRolesAutoRemove: z.string().exactOptional(),
                      syncData: z.string().exactOptional(),
                      syncChannels: z.string().exactOptional(),
                      syncAvatar: z.boolean().exactOptional(),
                      groupFilter: z.boolean().exactOptional(),
                      backgroundSync: z
                        .object({
                          enabled: z.string().exactOptional(),
                          interval: z.string().exactOptional(),
                          newUsers: z.string().exactOptional(),
                          existingUsers: z.string().exactOptional(),
                        })
                        .exactOptional(),
                      ee: z
                        .object({
                          syncActiveState: z.string().exactOptional(),
                          syncTeams: z.string().exactOptional(),
                          syncRoles: z.string().exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  saml: z
                    .object({
                      enabled: z.string().exactOptional(),
                      users: z.int().exactOptional(),
                      signatureValidationType: z.string().exactOptional(),
                      generateUsername: z.string().exactOptional(),
                      updateSubscriptionsOnLogin: z.string().exactOptional(),
                      syncRoles: z.string().exactOptional(),
                      userDataCustomFieldMap: z.boolean().exactOptional(),
                    })
                    .exactOptional(),
                  cas: z
                    .object({
                      enabled: z.boolean().exactOptional(),
                      users: z.int().exactOptional(),
                      allowUserCreation: z.boolean().exactOptional(),
                      alwaysSyncUserData: z.boolean().exactOptional(),
                    })
                    .exactOptional(),
                  oauth: z
                    .object({
                      apple: z
                        .object({
                          enabled: z.boolean().exactOptional(),
                          users: z.int().exactOptional(),
                        })
                        .exactOptional(),
                      github: z
                        .object({
                          enabled: z.boolean().exactOptional(),
                          users: z.int().exactOptional(),
                        })
                        .exactOptional(),
                      gitlab: z
                        .object({
                          enabled: z.boolean().exactOptional(),
                          users: z.int().exactOptional(),
                        })
                        .exactOptional(),
                      google: z
                        .object({
                          enabled: z.boolean().exactOptional(),
                          users: z.int().exactOptional(),
                        })
                        .exactOptional(),
                      nextcloud: z
                        .object({
                          enabled: z.boolean().exactOptional(),
                          users: z.int().exactOptional(),
                        })
                        .exactOptional(),
                      custom: z.object({}).exactOptional(),
                    })
                    .exactOptional(),
                })
                .exactOptional(),
              importer: z
                .object({
                  totalCSVImportedUsers: z.int().exactOptional(),
                  totalHipchatEnterpriseImportedUsers: z.int().exactOptional(),
                  totalSlackImportedUsers: z.int().exactOptional(),
                  totalSlackUsersImportedUsers: z.int().exactOptional(),
                })
                .exactOptional(),
              videoConf: z
                .object({
                  videoConference: z
                    .object({ started: z.int().exactOptional(), ended: z.int().exactOptional() })
                    .exactOptional(),
                  direct: z
                    .object({
                      calling: z.int().exactOptional(),
                      started: z.int().exactOptional(),
                      ended: z.int().exactOptional(),
                    })
                    .exactOptional(),
                  livechat: z
                    .object({ started: z.int().exactOptional(), ended: z.int().exactOptional() })
                    .exactOptional(),
                  settings: z
                    .object({
                      provider: z.string().exactOptional(),
                      dms: z.string().exactOptional(),
                      channels: z.string().exactOptional(),
                      groups: z.string().exactOptional(),
                      teams: z.string().exactOptional(),
                    })
                    .exactOptional(),
                })
                .exactOptional(),
              contactVerification: z
                .object({
                  totalContacts: z.int().exactOptional(),
                  totalUnknownContacts: z.int().exactOptional(),
                  totalMergedContacts: z.string().exactOptional(),
                  totalConflicts: z.int().exactOptional(),
                  totalResolvedConflicts: z.string().exactOptional(),
                  totalBlockedContacts: z.int().exactOptional(),
                  totalPartiallyBlockedContacts: z.int().exactOptional(),
                  totalFullyBlockedContacts: z.int().exactOptional(),
                  totalVerifiedContacts: z.int().exactOptional(),
                  avgChannelsPerContact: z.int().exactOptional(),
                  totalContactsWithoutChannels: z.int().exactOptional(),
                  totalImportedContacts: z.string().exactOptional(),
                  totalUpsellViews: z.string().exactOptional(),
                  totalUpsellClicks: z.string().exactOptional(),
                })
                .exactOptional(),
              dashboardCount: z.int().exactOptional(),
              messageAuditApply: z.int().exactOptional(),
              messageAuditLoad: z.int().exactOptional(),
              joinJitsiButton: z.int().exactOptional(),
              slashCommandsJitsi: z.int().exactOptional(),
              settings: z
                .object({
                  accounts: z.object({ account2fa: z.boolean().exactOptional() }).exactOptional(),
                  cannedResponses: z
                    .object({ cannedResponsesEnabled: z.boolean().exactOptional() })
                    .exactOptional(),
                  e2ee: z
                    .object({
                      e2e: z.boolean().exactOptional(),
                      e2eDefaultDirectRoom: z.boolean().exactOptional(),
                      e2eDefaultPrivateRoom: z.boolean().exactOptional(),
                    })
                    .exactOptional(),
                  email: z
                    .object({
                      smtp: z
                        .object({
                          smtpHost: z.string().exactOptional(),
                          smtpPort: z.string().exactOptional(),
                          fromEmail: z.string().exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  fileUpload: z
                    .object({ fileUploadEnable: z.boolean().exactOptional() })
                    .exactOptional(),
                  general: z
                    .object({
                      apps: z
                        .object({
                          frameworkDevMode: z.string().exactOptional(),
                          frameworkEnable: z.string().exactOptional(),
                        })
                        .exactOptional(),
                      nps: z.object({ surveyEnabled: z.boolean().exactOptional() }).exactOptional(),
                      update: z
                        .object({ updateChecker: z.boolean().exactOptional() })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  liveStreamAndBroadcasting: z
                    .object({
                      liveStream: z.string().exactOptional(),
                      broadcasting: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  message: z
                    .object({
                      allowEditing: z.boolean().exactOptional(),
                      allowDeleting: z.boolean().exactOptional(),
                      allowUnrecognizedSlashCommand: z.boolean().exactOptional(),
                      allowBadWordsFilter: z.boolean().exactOptional(),
                      readReceiptEnabled: z.boolean().exactOptional(),
                      readReceiptStoreUsers: z.boolean().exactOptional(),
                    })
                    .exactOptional(),
                  push: z.object({ pushEnable: z.boolean().exactOptional() }).exactOptional(),
                  search: z
                    .object({
                      defaultProvider: z
                        .object({ globalSearchEnabled: z.string().exactOptional() })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  threads: z
                    .object({ threadsEnabled: z.boolean().exactOptional() })
                    .exactOptional(),
                  webRTC: z
                    .object({
                      webRTCEnableChannel: z.string().exactOptional(),
                      webRTCEnablePrivate: z.string().exactOptional(),
                      webRTCEnableDirect: z.string().exactOptional(),
                    })
                    .exactOptional(),
                })
                .exactOptional(),
              totalBroadcastRooms: z.int().exactOptional(),
              totalTriggeredEmails: z.int().exactOptional(),
              pushQueue: z.int().exactOptional(),
              integrations: z
                .object({
                  totalIntegrations: z.int().exactOptional(),
                  totalIncoming: z.int().exactOptional(),
                  totalIncomingActive: z.int().exactOptional(),
                  totalOutgoing: z.int().exactOptional(),
                  totalOutgoingActive: z.int().exactOptional(),
                  totalWithScriptEnabled: z.int().exactOptional(),
                })
                .exactOptional(),
              enterprise: z
                .object({
                  modules: z.array(z.string()).exactOptional(),
                  tags: z.array(z.string()).exactOptional(),
                  seatRequests: z.int().exactOptional(),
                  livechatTags: z.int().exactOptional(),
                  cannedResponses: z.int().exactOptional(),
                  slas: z.int().exactOptional(),
                  omnichannelRoomsWithPriorities: z.int().exactOptional(),
                  omnichannelRoomsWithSlas: z.int().exactOptional(),
                  businessUnits: z.int().exactOptional(),
                  omnichannelPdfTranscriptSucceeded: z.int().exactOptional(),
                  livechatMonitors: z.int().exactOptional(),
                })
                .exactOptional(),
              teams: z
                .object({
                  totalTeams: z.int().exactOptional(),
                  totalRoomsInsideTeams: z.int().exactOptional(),
                  totalDefaultRoomsInsideTeams: z.int().exactOptional(),
                })
                .exactOptional(),
              totalRoomsWithStarred: z.int().exactOptional(),
              totalRoomsWithPinned: z.int().exactOptional(),
              totalUserTOTP: z.int().exactOptional(),
              totalUserEmail2fa: z.int().exactOptional(),
              totalPinned: z.int().exactOptional(),
              totalStarred: z.int().exactOptional(),
              totalLinkInvitation: z.int().exactOptional(),
              totalLinkInvitationUses: z.int().exactOptional(),
              totalEmailInvitation: z.int().exactOptional(),
              totalE2ERooms: z.int().exactOptional(),
              logoChange: z.boolean().exactOptional(),
              showHomeButton: z.boolean().exactOptional(),
              totalEncryptedMessages: z.int().exactOptional(),
              totalManuallyAddedUsers: z.int().exactOptional(),
              totalSubscriptionRoles: z.int().exactOptional(),
              totalUserRoles: z.int().exactOptional(),
              totalCustomRoles: z.int().exactOptional(),
              totalWebRTCCalls: z.string().exactOptional(),
              uncaughtExceptionsCount: z.int().exactOptional(),
              push: z.int().exactOptional(),
              pushSecured: z.boolean().exactOptional(),
              homeTitleChanged: z.boolean().exactOptional(),
              homeBodyChanged: z.boolean().exactOptional(),
              customCSSChanged: z.boolean().exactOptional(),
              onLogoutCustomScriptChanged: z.boolean().exactOptional(),
              loggedOutCustomScriptChanged: z.boolean().exactOptional(),
              loggedInCustomScriptChanged: z.boolean().exactOptional(),
              dailyPeakConnections: z.int().exactOptional(),
              maxMonthlyPeakConnections: z.int().exactOptional(),
              matrixFederation: z
                .object({
                  enabled: z.boolean().exactOptional(),
                  maximumSizeOfPublicRoomsUsers: z.boolean().exactOptional(),
                  biggestRoom: z.string().exactOptional(),
                  smallestRoom: z.string().exactOptional(),
                  amountOfExternalUsers: z.int().exactOptional(),
                  amountOfFederatedRooms: z.int().exactOptional(),
                  externalConnectedServers: z
                    .object({
                      quantity: z.int().exactOptional(),
                      servers: z.array(z.object({})).exactOptional(),
                    })
                    .exactOptional(),
                })
                .exactOptional(),
              createdAt: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              statsToken: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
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
      z.object({
        refresh: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        _id: z.string().exactOptional(),
        wizard: z
          .object({
            organizationType: z.string().exactOptional(),
            industry: z.string().exactOptional(),
            size: z.string().exactOptional(),
            country: z.string().exactOptional(),
            language: z.string().exactOptional(),
            serverType: z.string().exactOptional(),
            registerServer: z.boolean().exactOptional(),
          })
          .exactOptional(),
        uniqueId: z.string().exactOptional(),
        installedAt: z.string().exactOptional(),
        deploymentFingerprintHash: z.string().exactOptional(),
        deploymentFingerprintVerified: z.boolean().exactOptional(),
        version: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        branch: z.string().exactOptional(),
        totalUsers: z.int().exactOptional(),
        activeUsers: z.int().exactOptional(),
        activeGuests: z.int().exactOptional(),
        nonActiveUsers: z.int().exactOptional(),
        appUsers: z.int().exactOptional(),
        onlineUsers: z.int().exactOptional(),
        awayUsers: z.int().exactOptional(),
        busyUsers: z.int().exactOptional(),
        totalConnectedUsers: z.int().exactOptional(),
        offlineUsers: z.int().exactOptional(),
        userLanguages: z.object({ none: z.int().exactOptional() }).exactOptional(),
        totalRooms: z.int().exactOptional(),
        totalChannels: z.int().exactOptional(),
        totalPrivateGroups: z.int().exactOptional(),
        totalDirect: z.int().exactOptional(),
        totalLivechat: z.int().exactOptional(),
        totalDiscussions: z.int().exactOptional(),
        totalThreads: z.int().exactOptional(),
        totalLivechatVisitors: z.int().exactOptional(),
        totalLivechatAgents: z.int().exactOptional(),
        totalLivechatManagers: z.int().exactOptional(),
        livechatEnabled: z.boolean().exactOptional(),
        isDepartmentRemovalEnabled: z.boolean().exactOptional(),
        omnichannelSources: z.array(z.object({})).exactOptional(),
        totalLivechatRoomsWithDepartment: z.int().exactOptional(),
        departments: z.int().exactOptional(),
        totalTriggers: z.int().exactOptional(),
        archivedDepartments: z.int().exactOptional(),
        totalCustomFields: z.int().exactOptional(),
        totalLivechatPublicCustomFields: z.int().exactOptional(),
        livechatAutomaticForwardingUnansweredChats: z.boolean().exactOptional(),
        routingAlgorithm: z.string().exactOptional(),
        onHoldEnabled: z.string().exactOptional(),
        lastChattedAgentPreferred: z.string().exactOptional(),
        assignNewConversationsToContactManager: z.string().exactOptional(),
        visitorAbandonment: z.string().exactOptional(),
        emailInboxes: z.int().exactOptional(),
        BusinessHours: z
          .object({ total: z.int().exactOptional(), strategy: z.string().exactOptional() })
          .exactOptional(),
        chatsOnHold: z.int().exactOptional(),
        uniqueContactsOfLastMonth: z
          .object({
            contactsCount: z.int().exactOptional(),
            conversationsCount: z.int().exactOptional(),
            sources: z.array(z.object({})).exactOptional(),
          })
          .exactOptional(),
        omnichannelContactsBySource: z
          .object({
            contactsCount: z.int().exactOptional(),
            conversationsCount: z.int().exactOptional(),
            sources: z.array(z.object({})).exactOptional(),
          })
          .exactOptional(),
        totalChannelMessages: z.int().exactOptional(),
        uniqueContactsOfYesterday: z
          .object({
            contactsCount: z.int().exactOptional(),
            conversationsCount: z.int().exactOptional(),
            sources: z.array(z.object({})).exactOptional(),
          })
          .exactOptional(),
        uniqueContactsOfLastWeek: z
          .object({
            contactsCount: z.int().exactOptional(),
            conversationsCount: z.int().exactOptional(),
            sources: z.array(z.object({})).exactOptional(),
          })
          .exactOptional(),
        totalPrivateGroupMessages: z.int().exactOptional(),
        totalDiscussionsMessages: z.int().exactOptional(),
        totalDirectMessages: z.int().exactOptional(),
        totalLivechatMessages: z.int().exactOptional(),
        totalMessages: z.int().exactOptional(),
        lastLogin: z.string().exactOptional(),
        lastMessageSentAt: z.string().exactOptional(),
        lastSeenSubscription: z.string().exactOptional(),
        os: z
          .object({
            type: z.string().exactOptional(),
            platform: z.string().exactOptional(),
            arch: z.string().exactOptional(),
            release: z.string().exactOptional(),
            uptime: z.number().exactOptional(),
            loadavg: z.array(z.number()).exactOptional(),
            totalmem: z.int().exactOptional(),
            freemem: z.int().exactOptional(),
            cpus: z
              .array(
                z.object({
                  model: z.string().exactOptional(),
                  speed: z.int().exactOptional(),
                  times: z
                    .object({
                      user: z.int().exactOptional(),
                      nice: z.int().exactOptional(),
                      sys: z.int().exactOptional(),
                      idle: z.int().exactOptional(),
                      irq: z.int().exactOptional(),
                    })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        process: z
          .object({
            nodeVersion: z.string().exactOptional(),
            pid: z.int().exactOptional(),
            uptime: z.number().exactOptional(),
          })
          .exactOptional(),
        deploy: z
          .object({ method: z.string().exactOptional(), platform: z.string().exactOptional() })
          .exactOptional(),
        fips: z.boolean().exactOptional(),
        readReceiptsEnabled: z.boolean().exactOptional(),
        readReceiptsDetailed: z.boolean().exactOptional(),
        enterpriseReady: z.boolean().exactOptional(),
        fileStoreType: z.string().exactOptional(),
        uploadsTotal: z.int().exactOptional(),
        uploadsTotalSize: z.int().exactOptional(),
        migration: z
          .object({
            _id: z.string().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            locked: z.boolean().exactOptional(),
            version: z.int().exactOptional(),
          })
          .exactOptional(),
        instanceCount: z.int().exactOptional(),
        msEnabled: z.boolean().exactOptional(),
        oplogEnabled: z.boolean().exactOptional(),
        mongoVersion: z.string().exactOptional(),
        mongoStorageEngine: z.string().exactOptional(),
        apps: z
          .object({
            engineVersion: z.string().exactOptional(),
            totalInstalled: z.int().exactOptional(),
            totalActive: z.int().exactOptional(),
            totalFailed: z.int().exactOptional(),
            totalPrivateApps: z.int().exactOptional(),
            totalPrivateAppsEnabled: z.int().exactOptional(),
          })
          .exactOptional(),
        uniqueUsersOfYesterday: z
          .object({
            year: z.int().exactOptional(),
            month: z.int().exactOptional(),
            day: z.int().exactOptional(),
            data: z.array(z.object({})).exactOptional(),
          })
          .exactOptional(),
        uniqueDevicesOfYesterday: z
          .object({
            year: z.int().exactOptional(),
            month: z.int().exactOptional(),
            day: z.int().exactOptional(),
            data: z.array(z.object({})).exactOptional(),
          })
          .exactOptional(),
        uniqueUsersOfLastMonth: z
          .object({
            year: z.int().exactOptional(),
            month: z.int().exactOptional(),
            day: z.int().exactOptional(),
            data: z.array(z.object({})).exactOptional(),
          })
          .exactOptional(),
        uniqueUsersOfLastWeek: z
          .object({
            year: z.int().exactOptional(),
            month: z.int().exactOptional(),
            day: z.int().exactOptional(),
            data: z.array(z.object({})).exactOptional(),
          })
          .exactOptional(),
        uniqueOSOfYesterday: z
          .object({
            year: z.int().exactOptional(),
            month: z.int().exactOptional(),
            day: z.int().exactOptional(),
            data: z.array(z.object({})).exactOptional(),
          })
          .exactOptional(),
        uniqueDevicesOfLastMonth: z
          .object({
            year: z.int().exactOptional(),
            month: z.int().exactOptional(),
            day: z.int().exactOptional(),
            data: z.array(z.object({})).exactOptional(),
          })
          .exactOptional(),
        uniqueOSOfLastMonth: z
          .object({
            year: z.int().exactOptional(),
            month: z.int().exactOptional(),
            day: z.int().exactOptional(),
            data: z.array(z.object({})).exactOptional(),
          })
          .exactOptional(),
        uniqueDevicesOfLastWeek: z
          .object({
            year: z.int().exactOptional(),
            month: z.int().exactOptional(),
            day: z.int().exactOptional(),
            data: z.array(z.object({})).exactOptional(),
          })
          .exactOptional(),
        uniqueOSOfLastWeek: z
          .object({
            year: z.int().exactOptional(),
            month: z.int().exactOptional(),
            day: z.int().exactOptional(),
            data: z.array(z.object({})).exactOptional(),
          })
          .exactOptional(),
        services: z
          .object({
            ldap: z
              .object({
                users: z.int().exactOptional(),
                enabled: z.boolean().exactOptional(),
                loginFallback: z.boolean().exactOptional(),
                encryption: z.string().exactOptional(),
                mergeUsers: z.boolean().exactOptional(),
                syncRoles: z.string().exactOptional(),
                syncRolesAutoRemove: z.string().exactOptional(),
                syncData: z.string().exactOptional(),
                syncChannels: z.string().exactOptional(),
                syncAvatar: z.boolean().exactOptional(),
                groupFilter: z.boolean().exactOptional(),
                backgroundSync: z
                  .object({
                    enabled: z.string().exactOptional(),
                    interval: z.string().exactOptional(),
                    newUsers: z.string().exactOptional(),
                    existingUsers: z.string().exactOptional(),
                  })
                  .exactOptional(),
                ee: z
                  .object({
                    syncActiveState: z.string().exactOptional(),
                    syncTeams: z.string().exactOptional(),
                    syncRoles: z.string().exactOptional(),
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            saml: z
              .object({
                enabled: z.string().exactOptional(),
                users: z.int().exactOptional(),
                signatureValidationType: z.string().exactOptional(),
                generateUsername: z.string().exactOptional(),
                updateSubscriptionsOnLogin: z.string().exactOptional(),
                syncRoles: z.string().exactOptional(),
                userDataCustomFieldMap: z.boolean().exactOptional(),
              })
              .exactOptional(),
            cas: z
              .object({
                enabled: z.boolean().exactOptional(),
                users: z.int().exactOptional(),
                allowUserCreation: z.boolean().exactOptional(),
                alwaysSyncUserData: z.boolean().exactOptional(),
              })
              .exactOptional(),
            oauth: z
              .object({
                apple: z
                  .object({ enabled: z.boolean().exactOptional(), users: z.int().exactOptional() })
                  .exactOptional(),
                github: z
                  .object({ enabled: z.boolean().exactOptional(), users: z.int().exactOptional() })
                  .exactOptional(),
                gitlab: z
                  .object({ enabled: z.boolean().exactOptional(), users: z.int().exactOptional() })
                  .exactOptional(),
                google: z
                  .object({ enabled: z.boolean().exactOptional(), users: z.int().exactOptional() })
                  .exactOptional(),
                nextcloud: z
                  .object({ enabled: z.boolean().exactOptional(), users: z.int().exactOptional() })
                  .exactOptional(),
                custom: z.object({}).exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        importer: z
          .object({
            totalCSVImportedUsers: z.int().exactOptional(),
            totalHipchatEnterpriseImportedUsers: z.int().exactOptional(),
            totalSlackImportedUsers: z.int().exactOptional(),
            totalSlackUsersImportedUsers: z.int().exactOptional(),
          })
          .exactOptional(),
        videoConf: z
          .object({
            videoConference: z
              .object({ started: z.int().exactOptional(), ended: z.int().exactOptional() })
              .exactOptional(),
            direct: z
              .object({
                calling: z.int().exactOptional(),
                started: z.int().exactOptional(),
                ended: z.int().exactOptional(),
              })
              .exactOptional(),
            livechat: z
              .object({ started: z.int().exactOptional(), ended: z.int().exactOptional() })
              .exactOptional(),
            settings: z
              .object({
                provider: z.string().exactOptional(),
                dms: z.string().exactOptional(),
                channels: z.string().exactOptional(),
                groups: z.string().exactOptional(),
                teams: z.string().exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        contactVerification: z
          .object({
            totalContacts: z.int().exactOptional(),
            totalUnknownContacts: z.int().exactOptional(),
            totalMergedContacts: z.string().exactOptional(),
            totalConflicts: z.int().exactOptional(),
            totalResolvedConflicts: z.string().exactOptional(),
            totalBlockedContacts: z.int().exactOptional(),
            totalPartiallyBlockedContacts: z.int().exactOptional(),
            totalFullyBlockedContacts: z.int().exactOptional(),
            totalVerifiedContacts: z.int().exactOptional(),
            avgChannelsPerContact: z.int().exactOptional(),
            totalContactsWithoutChannels: z.int().exactOptional(),
            totalImportedContacts: z.string().exactOptional(),
            totalUpsellViews: z.string().exactOptional(),
            totalUpsellClicks: z.string().exactOptional(),
          })
          .exactOptional(),
        dashboardCount: z.int().exactOptional(),
        messageAuditApply: z.int().exactOptional(),
        messageAuditLoad: z.int().exactOptional(),
        joinJitsiButton: z.int().exactOptional(),
        slashCommandsJitsi: z.int().exactOptional(),
        settings: z
          .object({
            accounts: z.object({ account2fa: z.boolean().exactOptional() }).exactOptional(),
            cannedResponses: z
              .object({ cannedResponsesEnabled: z.boolean().exactOptional() })
              .exactOptional(),
            e2ee: z
              .object({
                e2e: z.boolean().exactOptional(),
                e2eDefaultDirectRoom: z.boolean().exactOptional(),
                e2eDefaultPrivateRoom: z.boolean().exactOptional(),
              })
              .exactOptional(),
            email: z
              .object({
                smtp: z
                  .object({
                    smtpHost: z.string().exactOptional(),
                    smtpPort: z.string().exactOptional(),
                    fromEmail: z.string().exactOptional(),
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            fileUpload: z.object({ fileUploadEnable: z.boolean().exactOptional() }).exactOptional(),
            general: z
              .object({
                apps: z
                  .object({
                    frameworkDevMode: z.string().exactOptional(),
                    frameworkEnable: z.string().exactOptional(),
                  })
                  .exactOptional(),
                nps: z.object({ surveyEnabled: z.boolean().exactOptional() }).exactOptional(),
                update: z.object({ updateChecker: z.boolean().exactOptional() }).exactOptional(),
              })
              .exactOptional(),
            liveStreamAndBroadcasting: z
              .object({
                liveStream: z.string().exactOptional(),
                broadcasting: z.string().exactOptional(),
              })
              .exactOptional(),
            message: z
              .object({
                allowEditing: z.boolean().exactOptional(),
                allowDeleting: z.boolean().exactOptional(),
                allowUnrecognizedSlashCommand: z.boolean().exactOptional(),
                allowBadWordsFilter: z.boolean().exactOptional(),
                readReceiptEnabled: z.boolean().exactOptional(),
                readReceiptStoreUsers: z.boolean().exactOptional(),
              })
              .exactOptional(),
            push: z.object({ pushEnable: z.boolean().exactOptional() }).exactOptional(),
            search: z
              .object({
                defaultProvider: z
                  .object({ globalSearchEnabled: z.string().exactOptional() })
                  .exactOptional(),
              })
              .exactOptional(),
            threads: z.object({ threadsEnabled: z.boolean().exactOptional() }).exactOptional(),
            webRTC: z
              .object({
                webRTCEnableChannel: z.string().exactOptional(),
                webRTCEnablePrivate: z.string().exactOptional(),
                webRTCEnableDirect: z.string().exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        totalBroadcastRooms: z.int().exactOptional(),
        totalTriggeredEmails: z.int().exactOptional(),
        pushQueue: z.int().exactOptional(),
        integrations: z
          .object({
            totalIntegrations: z.int().exactOptional(),
            totalIncoming: z.int().exactOptional(),
            totalIncomingActive: z.int().exactOptional(),
            totalOutgoing: z.int().exactOptional(),
            totalOutgoingActive: z.int().exactOptional(),
            totalWithScriptEnabled: z.int().exactOptional(),
          })
          .exactOptional(),
        enterprise: z
          .object({
            modules: z.array(z.string()).exactOptional(),
            tags: z.array(z.string()).exactOptional(),
            seatRequests: z.int().exactOptional(),
            livechatTags: z.int().exactOptional(),
            cannedResponses: z.int().exactOptional(),
            slas: z.int().exactOptional(),
            omnichannelRoomsWithPriorities: z.int().exactOptional(),
            omnichannelRoomsWithSlas: z.int().exactOptional(),
            businessUnits: z.int().exactOptional(),
            omnichannelPdfTranscriptSucceeded: z.int().exactOptional(),
            livechatMonitors: z.int().exactOptional(),
          })
          .exactOptional(),
        teams: z
          .object({
            totalTeams: z.int().exactOptional(),
            totalRoomsInsideTeams: z.int().exactOptional(),
            totalDefaultRoomsInsideTeams: z.int().exactOptional(),
          })
          .exactOptional(),
        totalRoomsWithStarred: z.int().exactOptional(),
        totalRoomsWithPinned: z.int().exactOptional(),
        totalUserTOTP: z.int().exactOptional(),
        totalUserEmail2fa: z.int().exactOptional(),
        totalPinned: z.int().exactOptional(),
        totalStarred: z.int().exactOptional(),
        totalLinkInvitation: z.int().exactOptional(),
        totalLinkInvitationUses: z.int().exactOptional(),
        totalEmailInvitation: z.int().exactOptional(),
        totalE2ERooms: z.int().exactOptional(),
        logoChange: z.boolean().exactOptional(),
        showHomeButton: z.boolean().exactOptional(),
        totalEncryptedMessages: z.int().exactOptional(),
        totalManuallyAddedUsers: z.int().exactOptional(),
        totalSubscriptionRoles: z.int().exactOptional(),
        totalUserRoles: z.int().exactOptional(),
        totalCustomRoles: z.int().exactOptional(),
        totalWebRTCCalls: z.string().exactOptional(),
        uncaughtExceptionsCount: z.int().exactOptional(),
        push: z.int().exactOptional(),
        pushSecured: z.boolean().exactOptional(),
        homeTitleChanged: z.boolean().exactOptional(),
        homeBodyChanged: z.boolean().exactOptional(),
        customCSSChanged: z.boolean().exactOptional(),
        onLogoutCustomScriptChanged: z.boolean().exactOptional(),
        loggedOutCustomScriptChanged: z.boolean().exactOptional(),
        loggedInCustomScriptChanged: z.boolean().exactOptional(),
        dailyPeakConnections: z.int().exactOptional(),
        maxMonthlyPeakConnections: z.int().exactOptional(),
        matrixFederation: z
          .object({
            enabled: z.boolean().exactOptional(),
            maximumSizeOfPublicRoomsUsers: z.boolean().exactOptional(),
            biggestRoom: z.string().exactOptional(),
            smallestRoom: z.string().exactOptional(),
            amountOfExternalUsers: z.int().exactOptional(),
            amountOfFederatedRooms: z.int().exactOptional(),
            externalConnectedServers: z
              .object({
                quantity: z.int().exactOptional(),
                servers: z.array(z.object({})).exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        createdAt: z.string().exactOptional(),
        _updatedAt: z.string().exactOptional(),
        statsToken: z.string().exactOptional(),
        success: z.boolean().exactOptional(),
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
      z.object({
        params: z
          .array(
            z.object({
              eventName: z
                .enum(['slashCommandsStats', 'updateCounter'])
                .meta({
                  description: 'The event type. Either `slashCommandsStats` or `updateCounter`.',
                  examples: ['slashCommandsStats'],
                }),
              timestamp: z
                .number()
                .meta({
                  description: 'The time the event happened, as a Unix timestamp in milliseconds.',
                  examples: [1759920000000],
                })
                .exactOptional(),
              command: z
                .string()
                .meta({
                  description:
                    "The slash command that was run, without the leading `/`. Use with the `slashCommandsStats` event.\nThe `jitsi` command increases the `Jitsi_Start_SlashCommands_Count` setting by 1. Other commands return a success response but don't change any counter.",
                  examples: ['jitsi'],
                })
                .exactOptional(),
              settingsId: z
                .string()
                .meta({
                  description:
                    'The ID of the counter setting to increase by 1. Use with the `updateCounter` event.',
                  examples: ['Engagement_Dashboard_Load_Count'],
                })
                .exactOptional(),
            }),
          )
          .meta({
            description: 'The list of telemetry events to send. Each event is an object.',
            examples: [[{ eventName: 'slashCommandsStats', command: 'jitsi' }]],
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  getApiV1EngagementDashboardUsersNewUsers: oc
    .route({
      method: 'GET',
      path: '/api/v1/engagement-dashboard/users/new-users',
      tags: ['Users Engagement'],
      summary: 'Get New Users',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nRetrieve the metrics of newly registered users during a specific period.\n\nPermission required: `view-engagement-dashboard`\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.1.0            | Unknown query parameters return `400`. Validation error messages changed. |\n|3.1.0            | Added       |',
    })
    .input(z.object({ start: z.string(), end: z.string() }))
    .output(
      z.object({
        days: z
          .array(z.object({ day: z.string().exactOptional(), users: z.int().exactOptional() }))
          .exactOptional(),
        period: z
          .object({ count: z.int().exactOptional(), variation: z.int().exactOptional() })
          .exactOptional(),
        yesterday: z
          .object({ count: z.int().exactOptional(), variation: z.int().exactOptional() })
          .exactOptional(),
        success: z.boolean().exactOptional(),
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
    .input(z.object({ start: z.string(), end: z.string() }))
    .output(
      z.object({
        month: z
          .array(
            z.object({
              usersList: z.array(z.string()).exactOptional(),
              users: z.int().exactOptional(),
              day: z.int().exactOptional(),
              month: z.int().exactOptional(),
              year: z.int().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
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
    .input(z.object({ start: z.string(), end: z.string() }))
    .output(
      z.object({
        week: z
          .array(
            z.object({
              users: z.int().exactOptional(),
              hour: z.int().exactOptional(),
              day: z.int().exactOptional(),
              month: z.int().exactOptional(),
              year: z.int().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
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
    .input(z.object({ start: z.string() }))
    .output(
      z.object({
        hours: z
          .array(z.object({ users: z.int().exactOptional(), hour: z.int().exactOptional() }))
          .exactOptional(),
        success: z.boolean().exactOptional(),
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
    .input(z.object({ start: z.string() }))
    .output(
      z.object({
        month: z
          .array(
            z.object({
              users: z.int().exactOptional(),
              day: z.int().exactOptional(),
              month: z.int().exactOptional(),
              year: z.int().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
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
    .input(z.object({ start: z.string(), end: z.string() }))
    .output(
      z.object({
        days: z
          .array(z.object({ day: z.string().exactOptional(), messages: z.int().exactOptional() }))
          .exactOptional(),
        period: z
          .object({ count: z.int().exactOptional(), variation: z.int().exactOptional() })
          .exactOptional(),
        yesterday: z
          .object({ count: z.int().exactOptional(), variation: z.int().exactOptional() })
          .exactOptional(),
        success: z.boolean().exactOptional(),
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
    .input(z.object({ start: z.string(), end: z.string() }))
    .output(
      z.object({
        origins: z
          .array(z.object({ messages: z.int().exactOptional(), t: z.string().exactOptional() }))
          .exactOptional(),
        success: z.boolean().exactOptional(),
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
    .input(z.object({ start: z.string(), end: z.string() }))
    .output(
      z.object({
        channels: z
          .array(
            z.object({
              messages: z.int().exactOptional(),
              t: z.string().exactOptional(),
              name: z.string().exactOptional(),
              usernames: z.array(z.object({})).exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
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
      z.object({
        start: z.string(),
        end: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        channels: z
          .array(
            z.object({
              room: z
                .object({
                  _id: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                  ts: z.string().exactOptional(),
                  t: z.string().exactOptional(),
                  _updatedAt: z.string().exactOptional(),
                })
                .exactOptional(),
              messages: z.int().exactOptional(),
              lastWeekMessages: z.int().exactOptional(),
              diffFromLastWeek: z.int().exactOptional(),
            }),
          )
          .exactOptional(),
        total: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
}
