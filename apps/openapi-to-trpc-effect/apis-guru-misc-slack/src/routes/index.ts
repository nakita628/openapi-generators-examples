import { initTRPC } from '@trpc/server'
import { adminAppsApproveRouter } from './admin-apps-approve'
import { adminAppsApprovedListRouter } from './admin-apps-approved-list'
import { adminAppsRequestsListRouter } from './admin-apps-requests-list'
import { adminAppsRestrictRouter } from './admin-apps-restrict'
import { adminAppsRestrictedListRouter } from './admin-apps-restricted-list'
import { adminConversationsArchiveRouter } from './admin-conversations-archive'
import { adminConversationsConvertToPrivateRouter } from './admin-conversations-convert-to-private'
import { adminConversationsCreateRouter } from './admin-conversations-create'
import { adminConversationsDeleteRouter } from './admin-conversations-delete'
import { adminConversationsDisconnectSharedRouter } from './admin-conversations-disconnect-shared'
import { adminConversationsEkmListOriginalConnectedChannelInfoRouter } from './admin-conversations-ekm-list-original-connected-channel-info'
import { adminConversationsGetConversationPrefsRouter } from './admin-conversations-get-conversation-prefs'
import { adminConversationsGetTeamsRouter } from './admin-conversations-get-teams'
import { adminConversationsInviteRouter } from './admin-conversations-invite'
import { adminConversationsRenameRouter } from './admin-conversations-rename'
import { adminConversationsRestrictAccessAddGroupRouter } from './admin-conversations-restrict-access-add-group'
import { adminConversationsRestrictAccessListGroupsRouter } from './admin-conversations-restrict-access-list-groups'
import { adminConversationsRestrictAccessRemoveGroupRouter } from './admin-conversations-restrict-access-remove-group'
import { adminConversationsSearchRouter } from './admin-conversations-search'
import { adminConversationsSetConversationPrefsRouter } from './admin-conversations-set-conversation-prefs'
import { adminConversationsSetTeamsRouter } from './admin-conversations-set-teams'
import { adminConversationsUnarchiveRouter } from './admin-conversations-unarchive'
import { adminEmojiAddRouter } from './admin-emoji-add'
import { adminEmojiAddAliasRouter } from './admin-emoji-add-alias'
import { adminEmojiListRouter } from './admin-emoji-list'
import { adminEmojiRemoveRouter } from './admin-emoji-remove'
import { adminEmojiRenameRouter } from './admin-emoji-rename'
import { adminInviteRequestsApproveRouter } from './admin-invite-requests-approve'
import { adminInviteRequestsApprovedListRouter } from './admin-invite-requests-approved-list'
import { adminInviteRequestsDeniedListRouter } from './admin-invite-requests-denied-list'
import { adminInviteRequestsDenyRouter } from './admin-invite-requests-deny'
import { adminInviteRequestsListRouter } from './admin-invite-requests-list'
import { adminTeamsAdminsListRouter } from './admin-teams-admins-list'
import { adminTeamsCreateRouter } from './admin-teams-create'
import { adminTeamsListRouter } from './admin-teams-list'
import { adminTeamsOwnersListRouter } from './admin-teams-owners-list'
import { adminTeamsSettingsInfoRouter } from './admin-teams-settings-info'
import { adminTeamsSettingsSetDefaultChannelsRouter } from './admin-teams-settings-set-default-channels'
import { adminTeamsSettingsSetDescriptionRouter } from './admin-teams-settings-set-description'
import { adminTeamsSettingsSetDiscoverabilityRouter } from './admin-teams-settings-set-discoverability'
import { adminTeamsSettingsSetIconRouter } from './admin-teams-settings-set-icon'
import { adminTeamsSettingsSetNameRouter } from './admin-teams-settings-set-name'
import { adminUsergroupsAddChannelsRouter } from './admin-usergroups-add-channels'
import { adminUsergroupsAddTeamsRouter } from './admin-usergroups-add-teams'
import { adminUsergroupsListChannelsRouter } from './admin-usergroups-list-channels'
import { adminUsergroupsRemoveChannelsRouter } from './admin-usergroups-remove-channels'
import { adminUsersAssignRouter } from './admin-users-assign'
import { adminUsersInviteRouter } from './admin-users-invite'
import { adminUsersListRouter } from './admin-users-list'
import { adminUsersRemoveRouter } from './admin-users-remove'
import { adminUsersSessionInvalidateRouter } from './admin-users-session-invalidate'
import { adminUsersSessionResetRouter } from './admin-users-session-reset'
import { adminUsersSetAdminRouter } from './admin-users-set-admin'
import { adminUsersSetExpirationRouter } from './admin-users-set-expiration'
import { adminUsersSetOwnerRouter } from './admin-users-set-owner'
import { adminUsersSetRegularRouter } from './admin-users-set-regular'
import { apiTestRouter } from './api-test'
import { appsEventAuthorizationsListRouter } from './apps-event-authorizations-list'
import { appsPermissionsInfoRouter } from './apps-permissions-info'
import { appsPermissionsRequestRouter } from './apps-permissions-request'
import { appsPermissionsResourcesListRouter } from './apps-permissions-resources-list'
import { appsPermissionsScopesListRouter } from './apps-permissions-scopes-list'
import { appsPermissionsUsersListRouter } from './apps-permissions-users-list'
import { appsPermissionsUsersRequestRouter } from './apps-permissions-users-request'
import { appsUninstallRouter } from './apps-uninstall'
import { authRevokeRouter } from './auth-revoke'
import { authTestRouter } from './auth-test'
import { botsInfoRouter } from './bots-info'
import { callsAddRouter } from './calls-add'
import { callsEndRouter } from './calls-end'
import { callsInfoRouter } from './calls-info'
import { callsParticipantsAddRouter } from './calls-participants-add'
import { callsParticipantsRemoveRouter } from './calls-participants-remove'
import { callsUpdateRouter } from './calls-update'
import { chatDeleteRouter } from './chat-delete'
import { chatDeleteScheduledMessageRouter } from './chat-delete-scheduled-message'
import { chatGetPermalinkRouter } from './chat-get-permalink'
import { chatMeMessageRouter } from './chat-me-message'
import { chatPostEphemeralRouter } from './chat-post-ephemeral'
import { chatPostMessageRouter } from './chat-post-message'
import { chatScheduleMessageRouter } from './chat-schedule-message'
import { chatScheduledMessagesListRouter } from './chat-scheduled-messages-list'
import { chatUnfurlRouter } from './chat-unfurl'
import { chatUpdateRouter } from './chat-update'
import { conversationsArchiveRouter } from './conversations-archive'
import { conversationsCloseRouter } from './conversations-close'
import { conversationsCreateRouter } from './conversations-create'
import { conversationsHistoryRouter } from './conversations-history'
import { conversationsInfoRouter } from './conversations-info'
import { conversationsInviteRouter } from './conversations-invite'
import { conversationsJoinRouter } from './conversations-join'
import { conversationsKickRouter } from './conversations-kick'
import { conversationsLeaveRouter } from './conversations-leave'
import { conversationsListRouter } from './conversations-list'
import { conversationsMarkRouter } from './conversations-mark'
import { conversationsMembersRouter } from './conversations-members'
import { conversationsOpenRouter } from './conversations-open'
import { conversationsRenameRouter } from './conversations-rename'
import { conversationsRepliesRouter } from './conversations-replies'
import { conversationsSetPurposeRouter } from './conversations-set-purpose'
import { conversationsSetTopicRouter } from './conversations-set-topic'
import { conversationsUnarchiveRouter } from './conversations-unarchive'
import { dialogOpenRouter } from './dialog-open'
import { dndEndDndRouter } from './dnd-end-dnd'
import { dndEndSnoozeRouter } from './dnd-end-snooze'
import { dndInfoRouter } from './dnd-info'
import { dndSetSnoozeRouter } from './dnd-set-snooze'
import { dndTeamInfoRouter } from './dnd-team-info'
import { emojiListRouter } from './emoji-list'
import { filesCommentsDeleteRouter } from './files-comments-delete'
import { filesDeleteRouter } from './files-delete'
import { filesInfoRouter } from './files-info'
import { filesListRouter } from './files-list'
import { filesRemoteAddRouter } from './files-remote-add'
import { filesRemoteInfoRouter } from './files-remote-info'
import { filesRemoteListRouter } from './files-remote-list'
import { filesRemoteRemoveRouter } from './files-remote-remove'
import { filesRemoteShareRouter } from './files-remote-share'
import { filesRemoteUpdateRouter } from './files-remote-update'
import { filesRevokePublicURLRouter } from './files-revoke-public-url'
import { filesSharedPublicURLRouter } from './files-shared-public-url'
import { filesUploadRouter } from './files-upload'
import { migrationExchangeRouter } from './migration-exchange'
import { oauthAccessRouter } from './oauth-access'
import { oauthTokenRouter } from './oauth-token'
import { oauthV2AccessRouter } from './oauth-v2-access'
import { pinsAddRouter } from './pins-add'
import { pinsListRouter } from './pins-list'
import { pinsRemoveRouter } from './pins-remove'
import { reactionsAddRouter } from './reactions-add'
import { reactionsGetRouter } from './reactions-get'
import { reactionsListRouter } from './reactions-list'
import { reactionsRemoveRouter } from './reactions-remove'
import { remindersAddRouter } from './reminders-add'
import { remindersCompleteRouter } from './reminders-complete'
import { remindersDeleteRouter } from './reminders-delete'
import { remindersInfoRouter } from './reminders-info'
import { remindersListRouter } from './reminders-list'
import { rtmConnectRouter } from './rtm-connect'
import { searchMessagesRouter } from './search-messages'
import { starsAddRouter } from './stars-add'
import { starsListRouter } from './stars-list'
import { starsRemoveRouter } from './stars-remove'
import { teamAccessLogsRouter } from './team-access-logs'
import { teamBillableInfoRouter } from './team-billable-info'
import { teamInfoRouter } from './team-info'
import { teamIntegrationLogsRouter } from './team-integration-logs'
import { teamProfileGetRouter } from './team-profile-get'
import { usergroupsCreateRouter } from './usergroups-create'
import { usergroupsDisableRouter } from './usergroups-disable'
import { usergroupsEnableRouter } from './usergroups-enable'
import { usergroupsListRouter } from './usergroups-list'
import { usergroupsUpdateRouter } from './usergroups-update'
import { usergroupsUsersListRouter } from './usergroups-users-list'
import { usergroupsUsersUpdateRouter } from './usergroups-users-update'
import { usersConversationsRouter } from './users-conversations'
import { usersDeletePhotoRouter } from './users-delete-photo'
import { usersGetPresenceRouter } from './users-get-presence'
import { usersIdentityRouter } from './users-identity'
import { usersInfoRouter } from './users-info'
import { usersListRouter } from './users-list'
import { usersLookupByEmailRouter } from './users-lookup-by-email'
import { usersProfileGetRouter } from './users-profile-get'
import { usersProfileSetRouter } from './users-profile-set'
import { usersSetActiveRouter } from './users-set-active'
import { usersSetPhotoRouter } from './users-set-photo'
import { usersSetPresenceRouter } from './users-set-presence'
import { viewsOpenRouter } from './views-open'
import { viewsPublishRouter } from './views-publish'
import { viewsPushRouter } from './views-push'
import { viewsUpdateRouter } from './views-update'
import { workflowsStepCompletedRouter } from './workflows-step-completed'
import { workflowsStepFailedRouter } from './workflows-step-failed'
import { workflowsUpdateStepRouter } from './workflows-update-step'

const t = initTRPC.create()

export const appRouter = t.router({
  adminAppsApprove: adminAppsApproveRouter,
  adminAppsApprovedList: adminAppsApprovedListRouter,
  adminAppsRequestsList: adminAppsRequestsListRouter,
  adminAppsRestrict: adminAppsRestrictRouter,
  adminAppsRestrictedList: adminAppsRestrictedListRouter,
  adminConversationsArchive: adminConversationsArchiveRouter,
  adminConversationsConvertToPrivate: adminConversationsConvertToPrivateRouter,
  adminConversationsCreate: adminConversationsCreateRouter,
  adminConversationsDelete: adminConversationsDeleteRouter,
  adminConversationsDisconnectShared: adminConversationsDisconnectSharedRouter,
  adminConversationsEkmListOriginalConnectedChannelInfo:
    adminConversationsEkmListOriginalConnectedChannelInfoRouter,
  adminConversationsGetConversationPrefs: adminConversationsGetConversationPrefsRouter,
  adminConversationsGetTeams: adminConversationsGetTeamsRouter,
  adminConversationsInvite: adminConversationsInviteRouter,
  adminConversationsRename: adminConversationsRenameRouter,
  adminConversationsRestrictAccessAddGroup: adminConversationsRestrictAccessAddGroupRouter,
  adminConversationsRestrictAccessListGroups: adminConversationsRestrictAccessListGroupsRouter,
  adminConversationsRestrictAccessRemoveGroup: adminConversationsRestrictAccessRemoveGroupRouter,
  adminConversationsSearch: adminConversationsSearchRouter,
  adminConversationsSetConversationPrefs: adminConversationsSetConversationPrefsRouter,
  adminConversationsSetTeams: adminConversationsSetTeamsRouter,
  adminConversationsUnarchive: adminConversationsUnarchiveRouter,
  adminEmojiAdd: adminEmojiAddRouter,
  adminEmojiAddAlias: adminEmojiAddAliasRouter,
  adminEmojiList: adminEmojiListRouter,
  adminEmojiRemove: adminEmojiRemoveRouter,
  adminEmojiRename: adminEmojiRenameRouter,
  adminInviteRequestsApprove: adminInviteRequestsApproveRouter,
  adminInviteRequestsApprovedList: adminInviteRequestsApprovedListRouter,
  adminInviteRequestsDeniedList: adminInviteRequestsDeniedListRouter,
  adminInviteRequestsDeny: adminInviteRequestsDenyRouter,
  adminInviteRequestsList: adminInviteRequestsListRouter,
  adminTeamsAdminsList: adminTeamsAdminsListRouter,
  adminTeamsCreate: adminTeamsCreateRouter,
  adminTeamsList: adminTeamsListRouter,
  adminTeamsOwnersList: adminTeamsOwnersListRouter,
  adminTeamsSettingsInfo: adminTeamsSettingsInfoRouter,
  adminTeamsSettingsSetDefaultChannels: adminTeamsSettingsSetDefaultChannelsRouter,
  adminTeamsSettingsSetDescription: adminTeamsSettingsSetDescriptionRouter,
  adminTeamsSettingsSetDiscoverability: adminTeamsSettingsSetDiscoverabilityRouter,
  adminTeamsSettingsSetIcon: adminTeamsSettingsSetIconRouter,
  adminTeamsSettingsSetName: adminTeamsSettingsSetNameRouter,
  adminUsergroupsAddChannels: adminUsergroupsAddChannelsRouter,
  adminUsergroupsAddTeams: adminUsergroupsAddTeamsRouter,
  adminUsergroupsListChannels: adminUsergroupsListChannelsRouter,
  adminUsergroupsRemoveChannels: adminUsergroupsRemoveChannelsRouter,
  adminUsersAssign: adminUsersAssignRouter,
  adminUsersInvite: adminUsersInviteRouter,
  adminUsersList: adminUsersListRouter,
  adminUsersRemove: adminUsersRemoveRouter,
  adminUsersSessionInvalidate: adminUsersSessionInvalidateRouter,
  adminUsersSessionReset: adminUsersSessionResetRouter,
  adminUsersSetAdmin: adminUsersSetAdminRouter,
  adminUsersSetExpiration: adminUsersSetExpirationRouter,
  adminUsersSetOwner: adminUsersSetOwnerRouter,
  adminUsersSetRegular: adminUsersSetRegularRouter,
  apiTest: apiTestRouter,
  appsEventAuthorizationsList: appsEventAuthorizationsListRouter,
  appsPermissionsInfo: appsPermissionsInfoRouter,
  appsPermissionsRequest: appsPermissionsRequestRouter,
  appsPermissionsResourcesList: appsPermissionsResourcesListRouter,
  appsPermissionsScopesList: appsPermissionsScopesListRouter,
  appsPermissionsUsersList: appsPermissionsUsersListRouter,
  appsPermissionsUsersRequest: appsPermissionsUsersRequestRouter,
  appsUninstall: appsUninstallRouter,
  authRevoke: authRevokeRouter,
  authTest: authTestRouter,
  botsInfo: botsInfoRouter,
  callsAdd: callsAddRouter,
  callsEnd: callsEndRouter,
  callsInfo: callsInfoRouter,
  callsParticipantsAdd: callsParticipantsAddRouter,
  callsParticipantsRemove: callsParticipantsRemoveRouter,
  callsUpdate: callsUpdateRouter,
  chatDelete: chatDeleteRouter,
  chatDeleteScheduledMessage: chatDeleteScheduledMessageRouter,
  chatGetPermalink: chatGetPermalinkRouter,
  chatMeMessage: chatMeMessageRouter,
  chatPostEphemeral: chatPostEphemeralRouter,
  chatPostMessage: chatPostMessageRouter,
  chatScheduleMessage: chatScheduleMessageRouter,
  chatScheduledMessagesList: chatScheduledMessagesListRouter,
  chatUnfurl: chatUnfurlRouter,
  chatUpdate: chatUpdateRouter,
  conversationsArchive: conversationsArchiveRouter,
  conversationsClose: conversationsCloseRouter,
  conversationsCreate: conversationsCreateRouter,
  conversationsHistory: conversationsHistoryRouter,
  conversationsInfo: conversationsInfoRouter,
  conversationsInvite: conversationsInviteRouter,
  conversationsJoin: conversationsJoinRouter,
  conversationsKick: conversationsKickRouter,
  conversationsLeave: conversationsLeaveRouter,
  conversationsList: conversationsListRouter,
  conversationsMark: conversationsMarkRouter,
  conversationsMembers: conversationsMembersRouter,
  conversationsOpen: conversationsOpenRouter,
  conversationsRename: conversationsRenameRouter,
  conversationsReplies: conversationsRepliesRouter,
  conversationsSetPurpose: conversationsSetPurposeRouter,
  conversationsSetTopic: conversationsSetTopicRouter,
  conversationsUnarchive: conversationsUnarchiveRouter,
  dialogOpen: dialogOpenRouter,
  dndEndDnd: dndEndDndRouter,
  dndEndSnooze: dndEndSnoozeRouter,
  dndInfo: dndInfoRouter,
  dndSetSnooze: dndSetSnoozeRouter,
  dndTeamInfo: dndTeamInfoRouter,
  emojiList: emojiListRouter,
  filesCommentsDelete: filesCommentsDeleteRouter,
  filesDelete: filesDeleteRouter,
  filesInfo: filesInfoRouter,
  filesList: filesListRouter,
  filesRemoteAdd: filesRemoteAddRouter,
  filesRemoteInfo: filesRemoteInfoRouter,
  filesRemoteList: filesRemoteListRouter,
  filesRemoteRemove: filesRemoteRemoveRouter,
  filesRemoteShare: filesRemoteShareRouter,
  filesRemoteUpdate: filesRemoteUpdateRouter,
  filesRevokePublicURL: filesRevokePublicURLRouter,
  filesSharedPublicURL: filesSharedPublicURLRouter,
  filesUpload: filesUploadRouter,
  migrationExchange: migrationExchangeRouter,
  oauthAccess: oauthAccessRouter,
  oauthToken: oauthTokenRouter,
  oauthV2Access: oauthV2AccessRouter,
  pinsAdd: pinsAddRouter,
  pinsList: pinsListRouter,
  pinsRemove: pinsRemoveRouter,
  reactionsAdd: reactionsAddRouter,
  reactionsGet: reactionsGetRouter,
  reactionsList: reactionsListRouter,
  reactionsRemove: reactionsRemoveRouter,
  remindersAdd: remindersAddRouter,
  remindersComplete: remindersCompleteRouter,
  remindersDelete: remindersDeleteRouter,
  remindersInfo: remindersInfoRouter,
  remindersList: remindersListRouter,
  rtmConnect: rtmConnectRouter,
  searchMessages: searchMessagesRouter,
  starsAdd: starsAddRouter,
  starsList: starsListRouter,
  starsRemove: starsRemoveRouter,
  teamAccessLogs: teamAccessLogsRouter,
  teamBillableInfo: teamBillableInfoRouter,
  teamInfo: teamInfoRouter,
  teamIntegrationLogs: teamIntegrationLogsRouter,
  teamProfileGet: teamProfileGetRouter,
  usergroupsCreate: usergroupsCreateRouter,
  usergroupsDisable: usergroupsDisableRouter,
  usergroupsEnable: usergroupsEnableRouter,
  usergroupsList: usergroupsListRouter,
  usergroupsUpdate: usergroupsUpdateRouter,
  usergroupsUsersList: usergroupsUsersListRouter,
  usergroupsUsersUpdate: usergroupsUsersUpdateRouter,
  usersConversations: usersConversationsRouter,
  usersDeletePhoto: usersDeletePhotoRouter,
  usersGetPresence: usersGetPresenceRouter,
  usersIdentity: usersIdentityRouter,
  usersInfo: usersInfoRouter,
  usersList: usersListRouter,
  usersLookupByEmail: usersLookupByEmailRouter,
  usersProfileGet: usersProfileGetRouter,
  usersProfileSet: usersProfileSetRouter,
  usersSetActive: usersSetActiveRouter,
  usersSetPhoto: usersSetPhotoRouter,
  usersSetPresence: usersSetPresenceRouter,
  viewsOpen: viewsOpenRouter,
  viewsPublish: viewsPublishRouter,
  viewsPush: viewsPushRouter,
  viewsUpdate: viewsUpdateRouter,
  workflowsStepCompleted: workflowsStepCompletedRouter,
  workflowsStepFailed: workflowsStepFailedRouter,
  workflowsUpdateStep: workflowsUpdateStepRouter,
})
