import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  DefsAppIdSchema,
  DefsBotIdSchema,
  DefsChannelIdSchema,
  DefsChannelSchema,
  DefsOkTrueSchema,
  DefsTeamSchema,
  DefsTsSchema,
  DefsUserIdSchema,
  ObjsBotProfileSchema,
  ObjsChannelSchema,
  ObjsCommentsSchema,
  ObjsConversationSchema,
  ObjsFileSchema,
  ObjsMessageSchema,
  ObjsPagingSchema,
  ObjsReminderSchema,
  ObjsResourcesSchema,
  ObjsResponseMetadataSchema,
  ObjsScopesSchema,
  ObjsSubteamSchema,
  ObjsTeamProfileFieldSchema,
  ObjsTeamSchema,
  ObjsUserProfileSchema,
  ObjsUserSchema,
} from './components'

export const contract = {
  postAdminAppsApprove: oc
    .route({
      method: 'POST',
      path: '/admin.apps.approve',
      tags: ['admin.apps', 'admin'],
      description: 'Approve an app for installation on a workspace.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  getAdminAppsApprovedList: oc
    .route({
      method: 'GET',
      path: '/admin.apps.approved.list',
      tags: ['admin.apps.approved', 'admin'],
      description: 'List approved apps for an org or workspace.',
      successDescription: 'Typical success response',
    })
    .input(
      v.object({
        token: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cursor: v.optional(v.string()),
        team_id: v.optional(v.string()),
        enterprise_id: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  getAdminAppsRequestsList: oc
    .route({
      method: 'GET',
      path: '/admin.apps.requests.list',
      tags: ['admin.apps.requests', 'admin'],
      description: 'List app requests for a team/workspace.',
      successDescription: 'Typical success response',
    })
    .input(
      v.object({
        token: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cursor: v.optional(v.string()),
        team_id: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  postAdminAppsRestrict: oc
    .route({
      method: 'POST',
      path: '/admin.apps.restrict',
      tags: ['admin.apps', 'admin'],
      description: 'Restrict an app for installation on a workspace.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  getAdminAppsRestrictedList: oc
    .route({
      method: 'GET',
      path: '/admin.apps.restricted.list',
      tags: ['admin.apps.restricted', 'admin'],
      description: 'List restricted apps for an org or workspace.',
      successDescription: 'Typical success response',
    })
    .input(
      v.object({
        token: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cursor: v.optional(v.string()),
        team_id: v.optional(v.string()),
        enterprise_id: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  postAdminConversationsArchive: oc
    .route({
      method: 'POST',
      path: '/admin.conversations.archive',
      tags: ['admin.conversations', 'admin'],
      description: 'Archive a public or private channel.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema }),
        v.description('Schema for successful response of admin.conversations.archive'),
      ),
    ),
  postAdminConversationsConvertToPrivate: oc
    .route({
      method: 'POST',
      path: '/admin.conversations.convertToPrivate',
      tags: ['admin.conversations', 'admin'],
      description: 'Convert a public channel to a private channel.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema }),
        v.description('Schema for successful response of admin.conversations.convertToPrivate'),
      ),
    ),
  postAdminConversationsCreate: oc
    .route({
      method: 'POST',
      path: '/admin.conversations.create',
      tags: ['admin.conversations', 'admin'],
      description: 'Create a public or private channel-based conversation.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({ channel_id: v.optional(DefsChannelIdSchema), ok: DefsOkTrueSchema }),
        v.description('Schema for successful response of admin.conversations.create'),
      ),
    ),
  postAdminConversationsDelete: oc
    .route({
      method: 'POST',
      path: '/admin.conversations.delete',
      tags: ['admin.conversations', 'admin'],
      description: 'Delete a public or private channel.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema }),
        v.description('Schema for successful response of admin.conversations.delete'),
      ),
    ),
  postAdminConversationsDisconnectShared: oc
    .route({
      method: 'POST',
      path: '/admin.conversations.disconnectShared',
      tags: ['admin.conversations', 'admin'],
      description: 'Disconnect a connected channel from one or more workspaces.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema }),
        v.description('Schema for successful response of admin.conversations.disconnectShared'),
      ),
    ),
  getAdminConversationsEkmListOriginalConnectedChannelInfo: oc
    .route({
      method: 'GET',
      path: '/admin.conversations.ekm.listOriginalConnectedChannelInfo',
      tags: ['admin.conversations.ekm', 'admin'],
      description:
        'List all disconnected channels—i.e., channels that were once connected to other workspaces and then disconnected—and the corresponding original channel IDs for key revocation with EKM.',
      successDescription: 'Typical success response',
    })
    .input(
      v.object({
        token: v.string(),
        channel_ids: v.optional(v.string()),
        team_ids: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cursor: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  getAdminConversationsGetConversationPrefs: oc
    .route({
      method: 'GET',
      path: '/admin.conversations.getConversationPrefs',
      tags: ['admin.conversations', 'admin'],
      description: 'Get conversation preferences for a public or private channel.',
      successDescription: 'Typical success response',
    })
    .input(v.object({ channel_id: v.string() }))
    .output(
      v.pipe(
        v.strictObject({
          ok: DefsOkTrueSchema,
          prefs: v.optional(
            v.partial(
              v.object({
                can_thread: v.partial(
                  v.object({ type: v.array(v.string()), user: v.array(v.string()) }),
                ),
                who_can_post: v.partial(
                  v.object({ type: v.array(v.string()), user: v.array(v.string()) }),
                ),
              }),
            ),
          ),
        }),
        v.description('Schema for successful response of admin.conversations.getConversationPrefs'),
      ),
    ),
  getAdminConversationsGetTeams: oc
    .route({
      method: 'GET',
      path: '/admin.conversations.getTeams',
      tags: ['admin.conversations', 'admin'],
      description:
        'Get all the workspaces a given public or private channel is connected to within this Enterprise org.',
      successDescription: 'Typical success response',
    })
    .input(
      v.object({
        channel_id: v.string(),
        cursor: v.optional(v.string()),
        limit: v.optional(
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
      v.pipe(
        v.strictObject({
          ok: DefsOkTrueSchema,
          response_metadata: v.optional(v.strictObject({ next_cursor: v.string() })),
          team_ids: v.array(DefsTeamSchema),
        }),
        v.description('Schema for successful response of admin.conversations.getTeams'),
      ),
    ),
  postAdminConversationsInvite: oc
    .route({
      method: 'POST',
      path: '/admin.conversations.invite',
      tags: ['admin.conversations', 'admin'],
      description: 'Invite a user to a public or private channel.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema }),
        v.description('Schema for successful response of admin.conversations.invite'),
      ),
    ),
  postAdminConversationsRename: oc
    .route({
      method: 'POST',
      path: '/admin.conversations.rename',
      tags: ['admin.conversations', 'admin'],
      description: 'Rename a public or private channel.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema }),
        v.description('Schema for successful response of admin.conversations.rename'),
      ),
    ),
  postAdminConversationsRestrictAccessAddGroup: oc
    .route({
      method: 'POST',
      path: '/admin.conversations.restrictAccess.addGroup',
      tags: ['admin.conversations.restrictAccess', 'admin'],
      description: 'Add an allowlist of IDP groups for accessing a channel',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  getAdminConversationsRestrictAccessListGroups: oc
    .route({
      method: 'GET',
      path: '/admin.conversations.restrictAccess.listGroups',
      tags: ['admin.conversations.restrictAccess', 'admin'],
      description: 'List all IDP Groups linked to a channel',
      successDescription: 'Typical success response',
    })
    .input(v.object({ token: v.string(), channel_id: v.string(), team_id: v.optional(v.string()) }))
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  postAdminConversationsRestrictAccessRemoveGroup: oc
    .route({
      method: 'POST',
      path: '/admin.conversations.restrictAccess.removeGroup',
      tags: ['admin.conversations.restrictAccess', 'admin'],
      description: 'Remove a linked IDP group linked from a private channel',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  getAdminConversationsSearch: oc
    .route({
      method: 'GET',
      path: '/admin.conversations.search',
      tags: ['admin.conversations', 'admin'],
      description: 'Search for public or private channels in an Enterprise organization.',
      successDescription: 'Typical success response',
    })
    .input(
      v.object({
        team_ids: v.optional(v.string()),
        query: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cursor: v.optional(v.string()),
        search_channel_types: v.optional(v.string()),
        sort: v.optional(v.string()),
        sort_dir: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.strictObject({ channels: v.array(ObjsChannelSchema), next_cursor: v.string() }),
        v.description('Schema for successful response of admin.conversations.search'),
      ),
    ),
  postAdminConversationsSetConversationPrefs: oc
    .route({
      method: 'POST',
      path: '/admin.conversations.setConversationPrefs',
      tags: ['admin.conversations', 'admin'],
      description: 'Set the posting permissions for a public or private channel.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema }),
        v.description('Schema for successful response of admin.conversations.setConversationPrefs'),
      ),
    ),
  postAdminConversationsSetTeams: oc
    .route({
      method: 'POST',
      path: '/admin.conversations.setTeams',
      tags: ['admin.conversations', 'admin'],
      description:
        'Set the workspaces in an Enterprise grid org that connect to a public or private channel.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  postAdminConversationsUnarchive: oc
    .route({
      method: 'POST',
      path: '/admin.conversations.unarchive',
      tags: ['admin.conversations', 'admin'],
      description: 'Unarchive a public or private channel.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema }),
        v.description('Schema for successful response of admin.conversations.unarchive'),
      ),
    ),
  postAdminEmojiAdd: oc
    .route({
      method: 'POST',
      path: '/admin.emoji.add',
      tags: ['admin.emoji', 'admin'],
      description: 'Add an emoji.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  postAdminEmojiAddAlias: oc
    .route({
      method: 'POST',
      path: '/admin.emoji.addAlias',
      tags: ['admin.emoji', 'admin'],
      description: 'Add an emoji alias.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  getAdminEmojiList: oc
    .route({
      method: 'GET',
      path: '/admin.emoji.list',
      tags: ['admin.emoji', 'admin'],
      description: 'List emoji for an Enterprise Grid organization.',
      successDescription: 'Typical success response',
    })
    .input(
      v.object({
        token: v.string(),
        cursor: v.optional(v.string()),
        limit: v.optional(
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
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  postAdminEmojiRemove: oc
    .route({
      method: 'POST',
      path: '/admin.emoji.remove',
      tags: ['admin.emoji', 'admin'],
      description: 'Remove an emoji across an Enterprise Grid organization',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  postAdminEmojiRename: oc
    .route({
      method: 'POST',
      path: '/admin.emoji.rename',
      tags: ['admin.emoji', 'admin'],
      description: 'Rename an emoji.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  postAdminInviteRequestsApprove: oc
    .route({
      method: 'POST',
      path: '/admin.inviteRequests.approve',
      tags: ['admin.inviteRequests', 'admin'],
      description: 'Approve a workspace invite request.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  getAdminInviteRequestsApprovedList: oc
    .route({
      method: 'GET',
      path: '/admin.inviteRequests.approved.list',
      tags: ['admin.inviteRequests.approved', 'admin'],
      description: 'List all approved workspace invite requests.',
      successDescription: 'Typical success response',
    })
    .input(
      v.object({
        team_id: v.optional(v.string()),
        cursor: v.optional(v.string()),
        limit: v.optional(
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
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  getAdminInviteRequestsDeniedList: oc
    .route({
      method: 'GET',
      path: '/admin.inviteRequests.denied.list',
      tags: ['admin.inviteRequests.denied', 'admin'],
      description: 'List all denied workspace invite requests.',
      successDescription: 'Typical success response',
    })
    .input(
      v.object({
        team_id: v.optional(v.string()),
        cursor: v.optional(v.string()),
        limit: v.optional(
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
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  postAdminInviteRequestsDeny: oc
    .route({
      method: 'POST',
      path: '/admin.inviteRequests.deny',
      tags: ['admin.inviteRequests', 'admin'],
      description: 'Deny a workspace invite request.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  getAdminInviteRequestsList: oc
    .route({
      method: 'GET',
      path: '/admin.inviteRequests.list',
      tags: ['admin.inviteRequests', 'admin'],
      description: 'List all pending workspace invite requests.',
      successDescription: 'Typical success response',
    })
    .input(
      v.object({
        team_id: v.optional(v.string()),
        cursor: v.optional(v.string()),
        limit: v.optional(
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
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  getAdminTeamsAdminsList: oc
    .route({
      method: 'GET',
      path: '/admin.teams.admins.list',
      tags: ['admin.teams.admins', 'admin'],
      description: 'List all of the admins on a given workspace.',
      successDescription: 'Typical success response',
    })
    .input(
      v.object({
        token: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cursor: v.optional(v.string()),
        team_id: v.string(),
      }),
    )
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  postAdminTeamsCreate: oc
    .route({
      method: 'POST',
      path: '/admin.teams.create',
      tags: ['admin.teams', 'admin'],
      description: 'Create an Enterprise team.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  getAdminTeamsList: oc
    .route({
      method: 'GET',
      path: '/admin.teams.list',
      tags: ['admin.teams', 'admin'],
      description: 'List all teams on an Enterprise organization',
      successDescription: 'Typical success response',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cursor: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  getAdminTeamsOwnersList: oc
    .route({
      method: 'GET',
      path: '/admin.teams.owners.list',
      tags: ['admin.teams.owners', 'admin'],
      description: 'List all of the owners on a given workspace.',
      successDescription: 'Typical success response',
    })
    .input(
      v.object({
        token: v.string(),
        team_id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cursor: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  getAdminTeamsSettingsInfo: oc
    .route({
      method: 'GET',
      path: '/admin.teams.settings.info',
      tags: ['admin.teams.settings', 'admin'],
      description: 'Fetch information about settings in a workspace',
      successDescription: 'Typical success response',
    })
    .input(v.object({ team_id: v.string() }))
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  postAdminTeamsSettingsSetDefaultChannels: oc
    .route({
      method: 'POST',
      path: '/admin.teams.settings.setDefaultChannels',
      tags: ['admin.teams.settings', 'admin'],
      description: 'Set the default channels of a workspace.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  postAdminTeamsSettingsSetDescription: oc
    .route({
      method: 'POST',
      path: '/admin.teams.settings.setDescription',
      tags: ['admin.teams.settings', 'admin'],
      description: 'Set the description of a given workspace.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  postAdminTeamsSettingsSetDiscoverability: oc
    .route({
      method: 'POST',
      path: '/admin.teams.settings.setDiscoverability',
      tags: ['admin.teams.settings', 'admin'],
      description:
        'An API method that allows admins to set the discoverability of a given workspace',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  postAdminTeamsSettingsSetIcon: oc
    .route({
      method: 'POST',
      path: '/admin.teams.settings.setIcon',
      tags: ['admin.teams.settings', 'admin'],
      description: 'Sets the icon of a workspace.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  postAdminTeamsSettingsSetName: oc
    .route({
      method: 'POST',
      path: '/admin.teams.settings.setName',
      tags: ['admin.teams.settings', 'admin'],
      description: 'Set the name of a given workspace.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  postAdminUsergroupsAddChannels: oc
    .route({
      method: 'POST',
      path: '/admin.usergroups.addChannels',
      tags: ['admin.usergroups', 'admin'],
      description: 'Add one or more default channels to an IDP group.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  postAdminUsergroupsAddTeams: oc
    .route({
      method: 'POST',
      path: '/admin.usergroups.addTeams',
      tags: ['admin.usergroups', 'admin'],
      description: 'Associate one or more default workspaces with an organization-wide IDP group.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  getAdminUsergroupsListChannels: oc
    .route({
      method: 'GET',
      path: '/admin.usergroups.listChannels',
      tags: ['admin.usergroups', 'admin'],
      description: 'List the channels linked to an org-level IDP group (user group).',
      successDescription: 'Typical success response',
    })
    .input(
      v.object({
        usergroup_id: v.string(),
        team_id: v.optional(v.string()),
        include_num_members: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  postAdminUsergroupsRemoveChannels: oc
    .route({
      method: 'POST',
      path: '/admin.usergroups.removeChannels',
      tags: ['admin.usergroups', 'admin'],
      description: 'Remove one or more default channels from an org-level IDP group (user group).',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  postAdminUsersAssign: oc
    .route({
      method: 'POST',
      path: '/admin.users.assign',
      tags: ['admin.users', 'admin'],
      description: 'Add an Enterprise user to a workspace.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  postAdminUsersInvite: oc
    .route({
      method: 'POST',
      path: '/admin.users.invite',
      tags: ['admin.users', 'admin'],
      description: 'Invite a user to a workspace.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  getAdminUsersList: oc
    .route({
      method: 'GET',
      path: '/admin.users.list',
      tags: ['admin.users', 'admin'],
      description: 'List users on a workspace',
      successDescription: 'Typical success response',
    })
    .input(
      v.object({
        team_id: v.string(),
        cursor: v.optional(v.string()),
        limit: v.optional(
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
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  postAdminUsersRemove: oc
    .route({
      method: 'POST',
      path: '/admin.users.remove',
      tags: ['admin.users', 'admin'],
      description: 'Remove a user from a workspace.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  postAdminUsersSessionInvalidate: oc
    .route({
      method: 'POST',
      path: '/admin.users.session.invalidate',
      tags: ['admin.users.session', 'admin'],
      description: 'Invalidate a single session for a user by session_id',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  postAdminUsersSessionReset: oc
    .route({
      method: 'POST',
      path: '/admin.users.session.reset',
      tags: ['admin.users.session', 'admin'],
      description: 'Wipes all valid sessions on all devices for a given user',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  postAdminUsersSetAdmin: oc
    .route({
      method: 'POST',
      path: '/admin.users.setAdmin',
      tags: ['admin.users', 'admin'],
      description: 'Set an existing guest, regular user, or owner to be an admin user.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  postAdminUsersSetExpiration: oc
    .route({
      method: 'POST',
      path: '/admin.users.setExpiration',
      tags: ['admin.users', 'admin'],
      description: 'Set an expiration for a guest user',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  postAdminUsersSetOwner: oc
    .route({
      method: 'POST',
      path: '/admin.users.setOwner',
      tags: ['admin.users', 'admin'],
      description: 'Set an existing guest, regular user, or admin user to be a workspace owner.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  postAdminUsersSetRegular: oc
    .route({
      method: 'POST',
      path: '/admin.users.setRegular',
      tags: ['admin.users', 'admin'],
      description: 'Set an existing guest user, admin user, or owner to be a regular user.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  getApiTest: oc
    .route({
      method: 'GET',
      path: '/api.test',
      tags: ['api'],
      description: 'Checks API calling code.',
      successDescription: 'Standard success response',
    })
    .input(v.object({ error: v.optional(v.string()), foo: v.optional(v.string()) }))
    .output(
      v.pipe(
        v.pipe(
          v.looseObject({ ok: DefsOkTrueSchema }),
          v.check((input) =>
            Object.entries(input).every(
              ([key, value]) => ['ok'].includes(key) || v.safeParse(v.object({}), value).success,
            ),
          ),
        ),
        v.description('Schema for successful response api.test method'),
      ),
    ),
  getAppsEventAuthorizationsList: oc
    .route({
      method: 'GET',
      path: '/apps.event.authorizations.list',
      tags: ['apps.event.authorizations', 'apps'],
      description:
        'Get a list of authorizations for the given event context. Each authorization represents an app installation that the event is visible to.',
      successDescription: 'Typical success response',
    })
    .input(
      v.object({
        event_context: v.string(),
        cursor: v.optional(v.string()),
        limit: v.optional(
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
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  getAppsPermissionsInfo: oc
    .route({
      method: 'GET',
      path: '/apps.permissions.info',
      tags: ['apps.permissions', 'apps'],
      description: 'Returns list of permissions this app has on a team.',
      successDescription: 'Standard success response when used with a user token',
    })
    .input(v.object({ token: v.optional(v.string()) }))
    .output(
      v.pipe(
        v.strictObject({
          info: v.object({
            app_home: v.partial(
              v.object({ resources: ObjsResourcesSchema, scopes: ObjsScopesSchema }),
            ),
            channel: v.partial(
              v.object({ resources: ObjsResourcesSchema, scopes: ObjsScopesSchema }),
            ),
            group: v.partial(
              v.object({ resources: ObjsResourcesSchema, scopes: ObjsScopesSchema }),
            ),
            im: v.partial(v.object({ resources: ObjsResourcesSchema, scopes: ObjsScopesSchema })),
            mpim: v.partial(v.object({ resources: ObjsResourcesSchema, scopes: ObjsScopesSchema })),
            team: v.object({ resources: ObjsResourcesSchema, scopes: ObjsScopesSchema }),
          }),
          ok: DefsOkTrueSchema,
        }),
        v.description('Schema for successful response from apps.permissions.info method'),
      ),
    ),
  getAppsPermissionsRequest: oc
    .route({
      method: 'GET',
      path: '/apps.permissions.request',
      tags: ['apps.permissions', 'apps'],
      description: 'Allows an app to request additional scopes',
      successDescription: 'Standard success response when used with a user token',
    })
    .input(v.object({ token: v.string(), scopes: v.string(), trigger_id: v.string() }))
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema }),
        v.description('Schema for successful response from apps.permissions.request method'),
      ),
    ),
  getAppsPermissionsResourcesList: oc
    .route({
      method: 'GET',
      path: '/apps.permissions.resources.list',
      tags: ['apps.permissions.resources', 'apps'],
      description: 'Returns list of resource grants this app has on a team.',
      successDescription: 'Typical successful paginated response',
    })
    .input(
      v.object({
        token: v.string(),
        cursor: v.optional(v.string()),
        limit: v.optional(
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
      v.pipe(
        v.looseObject({
          ok: DefsOkTrueSchema,
          resources: v.array(v.partial(v.object({ id: v.string(), type: v.string() }))),
          response_metadata: v.optional(v.strictObject({ next_cursor: v.string() })),
        }),
        v.description('Schema for successful response apps.permissions.resources.list method'),
      ),
    ),
  getAppsPermissionsScopesList: oc
    .route({
      method: 'GET',
      path: '/apps.permissions.scopes.list',
      tags: ['apps.permissions.scopes', 'apps'],
      description: 'Returns list of scopes this app has on a team.',
      successDescription: 'Typical successful paginated response',
    })
    .input(v.object({ token: v.string() }))
    .output(
      v.pipe(
        v.looseObject({
          ok: DefsOkTrueSchema,
          scopes: v.partial(
            v.looseObject({
              app_home: ObjsScopesSchema,
              channel: ObjsScopesSchema,
              group: ObjsScopesSchema,
              im: ObjsScopesSchema,
              mpim: ObjsScopesSchema,
              team: ObjsScopesSchema,
              user: ObjsScopesSchema,
            }),
          ),
        }),
        v.description('Schema for successful response api.permissions.scopes.list method'),
      ),
    ),
  getAppsPermissionsUsersList: oc
    .route({
      method: 'GET',
      path: '/apps.permissions.users.list',
      tags: ['apps.permissions.users', 'apps'],
      description: 'Returns list of user grants and corresponding scopes this app has on a team.',
      successDescription: 'Typical successful paginated response',
    })
    .input(
      v.object({
        token: v.string(),
        cursor: v.optional(v.string()),
        limit: v.optional(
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
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  getAppsPermissionsUsersRequest: oc
    .route({
      method: 'GET',
      path: '/apps.permissions.users.request',
      tags: ['apps.permissions.users', 'apps'],
      description:
        'Enables an app to trigger a permissions modal to grant an app access to a user access scope.',
      successDescription: 'Standard success response when used with a user token',
    })
    .input(
      v.object({ token: v.string(), scopes: v.string(), trigger_id: v.string(), user: v.string() }),
    )
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  getAppsUninstall: oc
    .route({
      method: 'GET',
      path: '/apps.uninstall',
      tags: ['apps'],
      description: 'Uninstalls your app from a workspace.',
      successDescription: 'Typical success response',
    })
    .input(
      v.object({
        token: v.optional(v.string()),
        client_id: v.optional(v.string()),
        client_secret: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema }),
        v.description('Schema for successful response from apps.uninstall method'),
      ),
    ),
  getAuthRevoke: oc
    .route({
      method: 'GET',
      path: '/auth.revoke',
      tags: ['auth'],
      description: 'Revokes a token.',
      successDescription: 'Typical success response',
    })
    .input(
      v.object({
        token: v.string(),
        test: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema, revoked: v.boolean() }),
        v.description('Schema for successful response from auth.revoke method'),
      ),
    ),
  getAuthTest: oc
    .route({
      method: 'GET',
      path: '/auth.test',
      tags: ['auth'],
      description: 'Checks authentication & identity.',
      successDescription: 'Standard success response when used with a user token',
    })
    .output(
      v.pipe(
        v.strictObject({
          bot_id: v.optional(DefsBotIdSchema),
          is_enterprise_install: v.optional(v.boolean()),
          ok: DefsOkTrueSchema,
          team: v.string(),
          team_id: DefsTeamSchema,
          url: v.string(),
          user: v.string(),
          user_id: DefsUserIdSchema,
        }),
        v.description('Schema for successful response auth.test method'),
      ),
    ),
  getBotsInfo: oc
    .route({
      method: 'GET',
      path: '/bots.info',
      tags: ['bots'],
      description: 'Gets information about a bot user.',
      successDescription: 'When successful, returns bot info by bot ID.',
    })
    .input(v.object({ token: v.string(), bot: v.optional(v.string()) }))
    .output(
      v.pipe(
        v.strictObject({
          bot: v.strictObject({
            app_id: DefsAppIdSchema,
            deleted: v.boolean(),
            icons: v.strictObject({
              image_36: v.pipe(v.string(), v.url()),
              image_48: v.pipe(v.string(), v.url()),
              image_72: v.pipe(v.string(), v.url()),
            }),
            id: DefsBotIdSchema,
            name: v.string(),
            updated: v.pipe(v.number(), v.integer()),
            user_id: v.optional(DefsUserIdSchema),
          }),
          ok: DefsOkTrueSchema,
        }),
        v.description('Schema for successful response from bots.info method'),
      ),
    ),
  postCallsAdd: oc
    .route({
      method: 'POST',
      path: '/calls.add',
      tags: ['calls'],
      description: 'Registers a new Call.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  postCallsEnd: oc
    .route({
      method: 'POST',
      path: '/calls.end',
      tags: ['calls'],
      description: 'Ends a Call.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  getCallsInfo: oc
    .route({
      method: 'GET',
      path: '/calls.info',
      tags: ['calls'],
      description: 'Returns information about a Call.',
      successDescription: 'Typical success response',
    })
    .input(v.object({ id: v.string() }))
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  postCallsParticipantsAdd: oc
    .route({
      method: 'POST',
      path: '/calls.participants.add',
      tags: ['calls.participants', 'calls'],
      description: 'Registers new participants added to a Call.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  postCallsParticipantsRemove: oc
    .route({
      method: 'POST',
      path: '/calls.participants.remove',
      tags: ['calls.participants', 'calls'],
      description: 'Registers participants removed from a Call.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  postCallsUpdate: oc
    .route({
      method: 'POST',
      path: '/calls.update',
      tags: ['calls'],
      description: 'Updates information about a Call.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  postChatDelete: oc
    .route({
      method: 'POST',
      path: '/chat.delete',
      tags: ['chat'],
      description: 'Deletes a message.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({ channel: DefsChannelSchema, ok: DefsOkTrueSchema, ts: DefsTsSchema }),
        v.description('Schema for successful response of chat.delete method'),
      ),
    ),
  postChatDeleteScheduledMessage: oc
    .route({
      method: 'POST',
      path: '/chat.deleteScheduledMessage',
      tags: ['chat'],
      description: 'Deletes a pending scheduled message from the queue.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema }),
        v.description('Schema for successful response from chat.deleteScheduledMessage method'),
      ),
    ),
  getChatGetPermalink: oc
    .route({
      method: 'GET',
      path: '/chat.getPermalink',
      tags: ['chat'],
      description: 'Retrieve a permalink URL for a specific extant message',
      successDescription: 'Standard success response',
    })
    .input(v.object({ token: v.string(), channel: v.string(), message_ts: v.string() }))
    .output(
      v.pipe(
        v.strictObject({
          channel: DefsChannelSchema,
          ok: DefsOkTrueSchema,
          permalink: v.pipe(v.string(), v.url()),
        }),
        v.description('Schema for successful response chat.getPermalink'),
      ),
    ),
  postChatMeMessage: oc
    .route({
      method: 'POST',
      path: '/chat.meMessage',
      tags: ['chat'],
      description: 'Share a me message into a channel.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({
          channel: v.optional(DefsChannelSchema),
          ok: DefsOkTrueSchema,
          ts: v.optional(DefsTsSchema),
        }),
        v.description('Schema for successful response from chat.meMessage method'),
      ),
    ),
  postChatPostEphemeral: oc
    .route({
      method: 'POST',
      path: '/chat.postEphemeral',
      tags: ['chat'],
      description: 'Sends an ephemeral message to a user in a channel.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({ message_ts: DefsTsSchema, ok: DefsOkTrueSchema }),
        v.description('Schema for successful response from chat.postEphemeral method'),
      ),
    ),
  postChatPostMessage: oc
    .route({
      method: 'POST',
      path: '/chat.postMessage',
      tags: ['chat'],
      description: 'Sends a message to a channel.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({
          channel: DefsChannelSchema,
          message: ObjsMessageSchema,
          ok: DefsOkTrueSchema,
          ts: DefsTsSchema,
        }),
        v.description('Schema for successful response of chat.postMessage method'),
      ),
    ),
  postChatScheduleMessage: oc
    .route({
      method: 'POST',
      path: '/chat.scheduleMessage',
      tags: ['chat'],
      description: 'Schedules a message to be sent to a channel.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({
          channel: DefsChannelSchema,
          message: v.strictObject({
            bot_id: DefsBotIdSchema,
            bot_profile: v.optional(ObjsBotProfileSchema),
            team: DefsTeamSchema,
            text: v.string(),
            type: v.string(),
            user: DefsUserIdSchema,
            username: v.optional(v.string()),
          }),
          ok: DefsOkTrueSchema,
          post_at: v.pipe(v.number(), v.integer()),
          scheduled_message_id: v.pipe(v.string(), v.regex(/^[Q][A-Z0-9]{8,}$/)),
        }),
        v.description('Schema for successful response of chat.scheduleMessage method'),
      ),
    ),
  getChatScheduledMessagesList: oc
    .route({
      method: 'GET',
      path: '/chat.scheduledMessages.list',
      tags: ['chat.scheduledMessages', 'chat'],
      description: 'Returns a list of scheduled messages.',
      successDescription: 'Typical success response',
    })
    .input(
      v.object({
        channel: v.optional(v.string()),
        latest: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        oldest: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cursor: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.strictObject({
          ok: DefsOkTrueSchema,
          response_metadata: v.strictObject({ next_cursor: v.string() }),
          scheduled_messages: v.array(
            v.strictObject({
              channel_id: DefsChannelIdSchema,
              date_created: v.pipe(v.number(), v.integer()),
              id: v.pipe(v.string(), v.regex(/^[Q][A-Z0-9]{8,}$/)),
              post_at: v.pipe(v.number(), v.integer()),
              text: v.optional(v.string()),
            }),
          ),
        }),
        v.description('Schema for successful response from chat.scheduledMessages.list method'),
      ),
    ),
  postChatUnfurl: oc
    .route({
      method: 'POST',
      path: '/chat.unfurl',
      tags: ['chat'],
      description: 'Provide custom unfurl behavior for user-posted URLs',
      successDescription: 'Typical, minimal success response',
    })
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema }),
        v.description('Schema for successful response from chat.unfurl method'),
      ),
    ),
  postChatUpdate: oc
    .route({
      method: 'POST',
      path: '/chat.update',
      tags: ['chat'],
      description: 'Updates a message.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({
          channel: v.string(),
          message: v.object({
            attachments: v.optional(v.array(v.object({}))),
            blocks: v.optional(v.object({})),
            text: v.string(),
          }),
          ok: DefsOkTrueSchema,
          text: v.string(),
          ts: v.string(),
        }),
        v.description('Schema for successful response of chat.update method'),
      ),
    ),
  postConversationsArchive: oc
    .route({
      method: 'POST',
      path: '/conversations.archive',
      tags: ['conversations'],
      description: 'Archives a conversation.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema }),
        v.description('Schema for successful response conversations.archive method'),
      ),
    ),
  postConversationsClose: oc
    .route({
      method: 'POST',
      path: '/conversations.close',
      tags: ['conversations'],
      description: 'Closes a direct message or multi-person direct message.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({
          already_closed: v.optional(v.boolean()),
          no_op: v.optional(v.boolean()),
          ok: DefsOkTrueSchema,
        }),
        v.description('Schema for successful response conversations.close method'),
      ),
    ),
  postConversationsCreate: oc
    .route({
      method: 'POST',
      path: '/conversations.create',
      tags: ['conversations'],
      description: 'Initiates a public or private channel-based conversation',
      successDescription:
        'If successful, the command returns a rather stark [conversation object](/types/conversation)',
    })
    .output(
      v.pipe(
        v.strictObject({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema }),
        v.description('Schema for successful response conversations.create method'),
      ),
    ),
  getConversationsHistory: oc
    .route({
      method: 'GET',
      path: '/conversations.history',
      tags: ['conversations'],
      description: "Fetches a conversation's history of messages and events.",
      successDescription: "Typical success response containing a channel's messages",
    })
    .input(
      v.object({
        token: v.optional(v.string()),
        channel: v.optional(v.string()),
        latest: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        oldest: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        inclusive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cursor: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.strictObject({
          channel_actions_count: v.pipe(v.number(), v.integer()),
          channel_actions_ts: v.any(),
          has_more: v.boolean(),
          messages: v.pipe(
            v.array(ObjsMessageSchema),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
          ok: DefsOkTrueSchema,
          pin_count: v.pipe(v.number(), v.integer()),
        }),
        v.description('Schema for successful response from conversations.history method'),
      ),
    ),
  getConversationsInfo: oc
    .route({
      method: 'GET',
      path: '/conversations.info',
      tags: ['conversations'],
      description: 'Retrieve information about a conversation.',
      successDescription:
        'Typical success response for a public channel. (Also, a response from a private channel and a multi-party IM is very similar to this example.)',
    })
    .input(
      v.object({
        token: v.optional(v.string()),
        channel: v.optional(v.string()),
        include_locale: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        include_num_members: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.strictObject({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema }),
        v.description('Schema for successful response conversations.info'),
      ),
    ),
  postConversationsInvite: oc
    .route({
      method: 'POST',
      path: '/conversations.invite',
      tags: ['conversations'],
      description: 'Invites users to a channel.',
      successDescription: 'Typical success response when an invitation is extended',
    })
    .output(
      v.pipe(
        v.strictObject({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema }),
        v.description('Schema for successful response from conversations.invite method'),
      ),
    ),
  postConversationsJoin: oc
    .route({
      method: 'POST',
      path: '/conversations.join',
      tags: ['conversations'],
      description: 'Joins an existing conversation.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({
          channel: ObjsConversationSchema,
          ok: DefsOkTrueSchema,
          response_metadata: v.optional(
            v.partial(
              v.object({
                warnings: v.pipe(
                  v.array(v.string()),
                  v.minLength(1),
                  v.check((input) => new Set(input).size === input.length),
                ),
              }),
            ),
          ),
          warning: v.optional(v.string()),
        }),
        v.description('Schema for successful response from conversations.join method'),
      ),
    ),
  postConversationsKick: oc
    .route({
      method: 'POST',
      path: '/conversations.kick',
      tags: ['conversations'],
      description: 'Removes a user from a conversation.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema }),
        v.description('Schema for successful response conversations.kick method'),
      ),
    ),
  postConversationsLeave: oc
    .route({
      method: 'POST',
      path: '/conversations.leave',
      tags: ['conversations'],
      description: 'Leaves a conversation.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({ not_in_channel: v.optional(v.literal(true)), ok: DefsOkTrueSchema }),
        v.description('Schema for successful response from conversations.leave method'),
      ),
    ),
  getConversationsList: oc
    .route({
      method: 'GET',
      path: '/conversations.list',
      tags: ['conversations'],
      description: 'Lists all channels in a Slack team.',
      successDescription: 'Typical success response with only public channels',
    })
    .input(
      v.object({
        token: v.optional(v.string()),
        exclude_archived: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        types: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cursor: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.strictObject({
          channels: v.pipe(
            v.array(ObjsConversationSchema),
            v.check((input) => new Set(input).size === input.length),
          ),
          ok: DefsOkTrueSchema,
          response_metadata: v.optional(v.strictObject({ next_cursor: v.string() })),
        }),
        v.description('Schema for successful response from conversations.list method'),
      ),
    ),
  postConversationsMark: oc
    .route({
      method: 'POST',
      path: '/conversations.mark',
      tags: ['conversations'],
      description: 'Sets the read cursor in a channel.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema }),
        v.description('Schema for successful response conversations.mark method'),
      ),
    ),
  getConversationsMembers: oc
    .route({
      method: 'GET',
      path: '/conversations.members',
      tags: ['conversations'],
      description: 'Retrieve members of a conversation.',
      successDescription: 'Typical paginated success response',
    })
    .input(
      v.object({
        token: v.optional(v.string()),
        channel: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cursor: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.strictObject({
          members: v.pipe(
            v.array(DefsUserIdSchema),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
          ok: DefsOkTrueSchema,
          response_metadata: v.strictObject({ next_cursor: v.string() }),
        }),
        v.description('Schema for successful response conversations.members method'),
      ),
    ),
  postConversationsOpen: oc
    .route({
      method: 'POST',
      path: '/conversations.open',
      tags: ['conversations'],
      description: 'Opens or resumes a direct message or multi-person direct message.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({
          already_open: v.optional(v.boolean()),
          channel: v.any(),
          no_op: v.optional(v.boolean()),
          ok: DefsOkTrueSchema,
        }),
        v.description(
          'Schema for successful response from conversations.open method when opening channels, ims, mpims',
        ),
      ),
    ),
  postConversationsRename: oc
    .route({
      method: 'POST',
      path: '/conversations.rename',
      tags: ['conversations'],
      description: 'Renames a conversation.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema }),
        v.description('Schema for successful response from conversations.rename method'),
      ),
    ),
  getConversationsReplies: oc
    .route({
      method: 'GET',
      path: '/conversations.replies',
      tags: ['conversations'],
      description: 'Retrieve a thread of messages posted to a conversation',
      successDescription: 'Typical success response',
    })
    .input(
      v.object({
        token: v.optional(v.string()),
        channel: v.optional(v.string()),
        ts: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        latest: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        oldest: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        inclusive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cursor: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.strictObject({
          has_more: v.optional(v.boolean()),
          messages: v.array(v.any()),
          ok: DefsOkTrueSchema,
        }),
        v.description('Schema for successful response from conversations.replies method'),
      ),
    ),
  postConversationsSetPurpose: oc
    .route({
      method: 'POST',
      path: '/conversations.setPurpose',
      tags: ['conversations'],
      description: 'Sets the purpose for a conversation.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema }),
        v.description('Schema for successful response from conversations.setPurpose method'),
      ),
    ),
  postConversationsSetTopic: oc
    .route({
      method: 'POST',
      path: '/conversations.setTopic',
      tags: ['conversations'],
      description: 'Sets the topic for a conversation.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema }),
        v.description('Schema for successful response from conversations.setTopic method'),
      ),
    ),
  postConversationsUnarchive: oc
    .route({
      method: 'POST',
      path: '/conversations.unarchive',
      tags: ['conversations'],
      description: 'Reverses conversation archival.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema }),
        v.description('Schema for successful response from conversations.unarchive method'),
      ),
    ),
  getDialogOpen: oc
    .route({
      method: 'GET',
      path: '/dialog.open',
      tags: ['dialog'],
      description: 'Open a dialog with a user',
      successDescription: 'Typical success response is quite minimal.',
    })
    .input(v.object({ dialog: v.string(), trigger_id: v.string() }))
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema }),
        v.description('Schema for successful response from dialog.open method'),
      ),
    ),
  postDndEndDnd: oc
    .route({
      method: 'POST',
      path: '/dnd.endDnd',
      tags: ['dnd'],
      description: "Ends the current user's Do Not Disturb session immediately.",
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema }),
        v.description('Schema for successful response from dnd.endDnd method'),
      ),
    ),
  postDndEndSnooze: oc
    .route({
      method: 'POST',
      path: '/dnd.endSnooze',
      tags: ['dnd'],
      description: "Ends the current user's snooze mode immediately.",
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({
          dnd_enabled: v.boolean(),
          next_dnd_end_ts: v.pipe(v.number(), v.integer()),
          next_dnd_start_ts: v.pipe(v.number(), v.integer()),
          ok: DefsOkTrueSchema,
          snooze_enabled: v.boolean(),
        }),
        v.description('Schema for successful response from dnd.endSnooze method'),
      ),
    ),
  getDndInfo: oc
    .route({
      method: 'GET',
      path: '/dnd.info',
      tags: ['dnd'],
      description: "Retrieves a user's current Do Not Disturb status.",
      successDescription: 'Typical success response',
    })
    .input(v.object({ token: v.optional(v.string()), user: v.optional(v.string()) }))
    .output(
      v.pipe(
        v.strictObject({
          dnd_enabled: v.boolean(),
          next_dnd_end_ts: v.pipe(v.number(), v.integer()),
          next_dnd_start_ts: v.pipe(v.number(), v.integer()),
          ok: DefsOkTrueSchema,
          snooze_enabled: v.optional(v.boolean()),
          snooze_endtime: v.optional(v.pipe(v.number(), v.integer())),
          snooze_remaining: v.optional(v.pipe(v.number(), v.integer())),
        }),
        v.description('Schema for successful response from dnd.info method'),
      ),
    ),
  postDndSetSnooze: oc
    .route({
      method: 'POST',
      path: '/dnd.setSnooze',
      tags: ['dnd'],
      description: 'Turns on Do Not Disturb mode for the current user, or changes its duration.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({
          ok: DefsOkTrueSchema,
          snooze_enabled: v.boolean(),
          snooze_endtime: v.pipe(v.number(), v.integer()),
          snooze_remaining: v.pipe(v.number(), v.integer()),
        }),
        v.description('Schema for successful response from dnd.setSnooze method'),
      ),
    ),
  getDndTeamInfo: oc
    .route({
      method: 'GET',
      path: '/dnd.teamInfo',
      tags: ['dnd'],
      description: 'Retrieves the Do Not Disturb status for up to 50 users on a team.',
      successDescription: 'Typical success response',
    })
    .input(v.object({ token: v.optional(v.string()), users: v.optional(v.string()) }))
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  getEmojiList: oc
    .route({
      method: 'GET',
      path: '/emoji.list',
      tags: ['emoji'],
      description: 'Lists custom emoji for a team.',
      successDescription: 'Typical success response',
    })
    .input(v.object({ token: v.string() }))
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  postFilesCommentsDelete: oc
    .route({
      method: 'POST',
      path: '/files.comments.delete',
      tags: ['files.comments', 'files'],
      description: 'Deletes an existing comment on a file.',
      successDescription: 'Standard success response is very simple',
    })
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema }),
        v.description('Schema for successful response files.comments.delete method'),
      ),
    ),
  postFilesDelete: oc
    .route({
      method: 'POST',
      path: '/files.delete',
      tags: ['files'],
      description: 'Deletes a file.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema }),
        v.description('Schema for successful response files.delete method'),
      ),
    ),
  getFilesInfo: oc
    .route({
      method: 'GET',
      path: '/files.info',
      tags: ['files'],
      description: 'Gets information about a file.',
      successDescription: 'Typical success response',
    })
    .input(
      v.object({
        token: v.optional(v.string()),
        file: v.optional(v.string()),
        count: v.optional(v.string()),
        page: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cursor: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.strictObject({
          comments: ObjsCommentsSchema,
          content_html: v.optional(v.nullable(v.any())),
          editor: v.optional(DefsUserIdSchema),
          file: ObjsFileSchema,
          ok: DefsOkTrueSchema,
          paging: v.optional(ObjsPagingSchema),
          response_metadata: v.optional(ObjsResponseMetadataSchema),
        }),
        v.description('Schema for successful response from files.info method'),
      ),
    ),
  getFilesList: oc
    .route({
      method: 'GET',
      path: '/files.list',
      tags: ['files'],
      description: 'List for a team, in a channel, or from a user with applied filters.',
      successDescription: 'Typical success response',
    })
    .input(
      v.object({
        token: v.optional(v.string()),
        user: v.optional(v.string()),
        channel: v.optional(v.string()),
        ts_from: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        ts_to: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        types: v.optional(v.string()),
        count: v.optional(v.string()),
        page: v.optional(v.string()),
        show_files_hidden_by_limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.strictObject({
          files: v.pipe(
            v.array(ObjsFileSchema),
            v.minLength(0),
            v.check((input) => new Set(input).size === input.length),
          ),
          ok: DefsOkTrueSchema,
          paging: ObjsPagingSchema,
        }),
        v.description('Schema for successful response from files.list method'),
      ),
    ),
  postFilesRemoteAdd: oc
    .route({
      method: 'POST',
      path: '/files.remote.add',
      tags: ['files.remote', 'files'],
      description: 'Adds a file from a remote service',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  getFilesRemoteInfo: oc
    .route({
      method: 'GET',
      path: '/files.remote.info',
      tags: ['files.remote', 'files'],
      description: 'Retrieve information about a remote file added to Slack',
      successDescription: 'Typical success response',
    })
    .input(
      v.object({
        token: v.optional(v.string()),
        file: v.optional(v.string()),
        external_id: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  getFilesRemoteList: oc
    .route({
      method: 'GET',
      path: '/files.remote.list',
      tags: ['files.remote', 'files'],
      description: 'Retrieve information about a remote file added to Slack',
      successDescription: 'Typical success response',
    })
    .input(
      v.object({
        token: v.optional(v.string()),
        channel: v.optional(v.string()),
        ts_from: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        ts_to: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cursor: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  postFilesRemoteRemove: oc
    .route({
      method: 'POST',
      path: '/files.remote.remove',
      tags: ['files.remote', 'files'],
      description: 'Remove a remote file.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  getFilesRemoteShare: oc
    .route({
      method: 'GET',
      path: '/files.remote.share',
      tags: ['files.remote', 'files'],
      description: 'Share a remote file into a channel.',
      successDescription: 'Typical success response',
    })
    .input(
      v.object({
        token: v.optional(v.string()),
        file: v.optional(v.string()),
        external_id: v.optional(v.string()),
        channels: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  postFilesRemoteUpdate: oc
    .route({
      method: 'POST',
      path: '/files.remote.update',
      tags: ['files.remote', 'files'],
      description: 'Updates an existing remote file.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  postFilesRevokePublicURL: oc
    .route({
      method: 'POST',
      path: '/files.revokePublicURL',
      tags: ['files'],
      description: 'Revokes public/external sharing access for a file',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({ file: ObjsFileSchema, ok: DefsOkTrueSchema }),
        v.description('Schema for successful response from files.revokePublicURL method'),
      ),
    ),
  postFilesSharedPublicURL: oc
    .route({
      method: 'POST',
      path: '/files.sharedPublicURL',
      tags: ['files'],
      description: 'Enables a file for public/external sharing.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({ file: ObjsFileSchema, ok: DefsOkTrueSchema }),
        v.description('Schema for successful response from files.sharedPublicURL method'),
      ),
    ),
  postFilesUpload: oc
    .route({
      method: 'POST',
      path: '/files.upload',
      tags: ['files'],
      description: 'Uploads or creates a file.',
      successDescription:
        'Success response after uploading a file to a channel with an initial message',
    })
    .output(
      v.pipe(
        v.strictObject({ file: ObjsFileSchema, ok: DefsOkTrueSchema }),
        v.description('Schema for successful response files.upload method'),
      ),
    ),
  getMigrationExchange: oc
    .route({
      method: 'GET',
      path: '/migration.exchange',
      tags: ['migration'],
      description: 'For Enterprise Grid workspaces, map local user IDs to global user IDs',
      successDescription: 'Typical success response when mappings exist for the specified user IDs',
    })
    .input(
      v.object({
        token: v.string(),
        users: v.string(),
        team_id: v.optional(v.string()),
        to_old: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.looseObject({
          enterprise_id: v.string(),
          invalid_user_ids: v.optional(v.array(v.string())),
          ok: DefsOkTrueSchema,
          team_id: DefsTeamSchema,
          user_id_map: v.optional(v.any()),
        }),
        v.description('Schema for successful response from migration.exchange method'),
      ),
    ),
  getOauthAccess: oc
    .route({
      method: 'GET',
      path: '/oauth.access',
      tags: ['oauth'],
      description: 'Exchanges a temporary OAuth verifier code for an access token.',
      successDescription: 'Successful user token negotiation for a single scope',
    })
    .input(
      v.object({
        client_id: v.optional(v.string()),
        client_secret: v.optional(v.string()),
        code: v.optional(v.string()),
        redirect_uri: v.optional(v.string()),
        single_channel: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  getOauthToken: oc
    .route({
      method: 'GET',
      path: '/oauth.token',
      tags: ['oauth'],
      description: 'Exchanges a temporary OAuth verifier code for a workspace token.',
      successDescription:
        'Success example using a workspace app produces a very different kind of response',
    })
    .input(
      v.object({
        client_id: v.optional(v.string()),
        client_secret: v.optional(v.string()),
        code: v.optional(v.string()),
        redirect_uri: v.optional(v.string()),
        single_channel: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  getOauthV2Access: oc
    .route({
      method: 'GET',
      path: '/oauth.v2.access',
      tags: ['oauth.v2', 'oauth'],
      description: 'Exchanges a temporary OAuth verifier code for an access token.',
      successDescription:
        'Successful token request with scopes for both a bot user and a user token',
    })
    .input(
      v.object({
        client_id: v.optional(v.string()),
        client_secret: v.optional(v.string()),
        code: v.string(),
        redirect_uri: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  postPinsAdd: oc
    .route({
      method: 'POST',
      path: '/pins.add',
      tags: ['pins'],
      description: 'Pins an item to a channel.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema }),
        v.description('Schema for successful response from pins.add method'),
      ),
    ),
  getPinsList: oc
    .route({
      method: 'GET',
      path: '/pins.list',
      tags: ['pins'],
      description: 'Lists items pinned to a channel.',
      successDescription: 'Typical success response',
    })
    .input(v.object({ token: v.string(), channel: v.string() }))
    .output(v.pipe(v.any(), v.description('Schema for successful response from pins.list method'))),
  postPinsRemove: oc
    .route({
      method: 'POST',
      path: '/pins.remove',
      tags: ['pins'],
      description: 'Un-pins an item from a channel.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema }),
        v.description('Schema for successful response from pins.remove method'),
      ),
    ),
  postReactionsAdd: oc
    .route({
      method: 'POST',
      path: '/reactions.add',
      tags: ['reactions'],
      description: 'Adds a reaction to an item.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema }),
        v.description('Schema for successful response from reactions.add method'),
      ),
    ),
  getReactionsGet: oc
    .route({
      method: 'GET',
      path: '/reactions.get',
      tags: ['reactions'],
      description: 'Gets reactions for an item.',
      successDescription: 'Typical success response',
    })
    .input(
      v.object({
        token: v.string(),
        channel: v.optional(v.string()),
        file: v.optional(v.string()),
        file_comment: v.optional(v.string()),
        full: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        timestamp: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.object({}),
        v.description('Schema for successful response from reactions.get method'),
      ),
    ),
  getReactionsList: oc
    .route({
      method: 'GET',
      path: '/reactions.list',
      tags: ['reactions'],
      description: 'Lists reactions made by a user.',
      successDescription: 'Typical success response',
    })
    .input(
      v.object({
        token: v.string(),
        user: v.optional(v.string()),
        full: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cursor: v.optional(v.string()),
        limit: v.optional(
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
      v.pipe(
        v.strictObject({
          items: v.array(v.any()),
          ok: DefsOkTrueSchema,
          paging: v.optional(ObjsPagingSchema),
          response_metadata: v.optional(ObjsResponseMetadataSchema),
        }),
        v.description('Schema for successful response from reactions.list method'),
      ),
    ),
  postReactionsRemove: oc
    .route({
      method: 'POST',
      path: '/reactions.remove',
      tags: ['reactions'],
      description: 'Removes a reaction from an item.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema }),
        v.description('Schema for successful response from reactions.remove method'),
      ),
    ),
  postRemindersAdd: oc
    .route({
      method: 'POST',
      path: '/reminders.add',
      tags: ['reminders'],
      description: 'Creates a reminder.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema, reminder: ObjsReminderSchema }),
        v.description('Schema for successful response from reminders.add method'),
      ),
    ),
  postRemindersComplete: oc
    .route({
      method: 'POST',
      path: '/reminders.complete',
      tags: ['reminders'],
      description: 'Marks a reminder as complete.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema }),
        v.description('Schema for successful response from reminders.complete method'),
      ),
    ),
  postRemindersDelete: oc
    .route({
      method: 'POST',
      path: '/reminders.delete',
      tags: ['reminders'],
      description: 'Deletes a reminder.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema }),
        v.description('Schema for successful response from reminders.delete method'),
      ),
    ),
  getRemindersInfo: oc
    .route({
      method: 'GET',
      path: '/reminders.info',
      tags: ['reminders'],
      description: 'Gets information about a reminder.',
      successDescription: 'Typical success response',
    })
    .input(v.object({ token: v.optional(v.string()), reminder: v.optional(v.string()) }))
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema, reminder: ObjsReminderSchema }),
        v.description('Schema for successful response from reminders.info method'),
      ),
    ),
  getRemindersList: oc
    .route({
      method: 'GET',
      path: '/reminders.list',
      tags: ['reminders'],
      description: 'Lists all reminders created by or for a given user.',
      successDescription: 'Typical success response',
    })
    .input(v.object({ token: v.optional(v.string()) }))
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema, reminders: v.array(ObjsReminderSchema) }),
        v.description('Schema for successful response from reminders.list method'),
      ),
    ),
  getRtmConnect: oc
    .route({
      method: 'GET',
      path: '/rtm.connect',
      tags: ['rtm'],
      description: 'Starts a Real Time Messaging session.',
      successDescription: 'Typical success response',
    })
    .input(
      v.object({
        token: v.string(),
        batch_presence_aware: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        presence_sub: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.strictObject({
          ok: DefsOkTrueSchema,
          self: v.strictObject({ id: DefsUserIdSchema, name: v.string() }),
          team: v.strictObject({ domain: v.string(), id: DefsTeamSchema, name: v.string() }),
          url: v.pipe(v.string(), v.url()),
        }),
        v.description('Schema for successful response from rtm.connect method'),
      ),
    ),
  getSearchMessages: oc
    .route({
      method: 'GET',
      path: '/search.messages',
      tags: ['search'],
      description: 'Searches for messages matching a query.',
      successDescription: 'Typical success response',
    })
    .input(
      v.object({
        token: v.string(),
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
        highlight: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        query: v.string(),
        sort: v.optional(v.string()),
        sort_dir: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  postStarsAdd: oc
    .route({
      method: 'POST',
      path: '/stars.add',
      tags: ['stars'],
      description: 'Adds a star to an item.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema }),
        v.description('Schema for successful response from stars.add method'),
      ),
    ),
  getStarsList: oc
    .route({
      method: 'GET',
      path: '/stars.list',
      tags: ['stars'],
      description: 'Lists stars for a user.',
      successDescription: 'Typical success response',
    })
    .input(
      v.object({
        token: v.optional(v.string()),
        count: v.optional(v.string()),
        page: v.optional(v.string()),
        cursor: v.optional(v.string()),
        limit: v.optional(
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
      v.pipe(
        v.strictObject({
          items: v.array(v.any()),
          ok: DefsOkTrueSchema,
          paging: v.optional(ObjsPagingSchema),
        }),
        v.description('Schema for successful response from stars.list method'),
      ),
    ),
  postStarsRemove: oc
    .route({
      method: 'POST',
      path: '/stars.remove',
      tags: ['stars'],
      description: 'Removes a star from an item.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema }),
        v.description('Schema for successful response from stars.remove method'),
      ),
    ),
  getTeamAccessLogs: oc
    .route({
      method: 'GET',
      path: '/team.accessLogs',
      tags: ['team'],
      description: 'Gets the access logs for the current team.',
      successDescription: 'This response demonstrates pagination and two access log entries.',
    })
    .input(
      v.object({
        token: v.string(),
        before: v.optional(v.string()),
        count: v.optional(v.string()),
        page: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.strictObject({
          logins: v.pipe(
            v.array(
              v.strictObject({
                count: v.pipe(v.number(), v.integer()),
                country: v.nullable(v.string()),
                date_first: v.pipe(v.number(), v.integer()),
                date_last: v.pipe(v.number(), v.integer()),
                ip: v.nullable(v.string()),
                isp: v.nullable(v.string()),
                region: v.nullable(v.string()),
                user_agent: v.string(),
                user_id: DefsUserIdSchema,
                username: v.string(),
              }),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
          ok: DefsOkTrueSchema,
          paging: ObjsPagingSchema,
        }),
        v.description('Schema for successful response from team.accessLogs method'),
      ),
    ),
  getTeamBillableInfo: oc
    .route({
      method: 'GET',
      path: '/team.billableInfo',
      tags: ['team'],
      description: 'Gets billable users information for the current team.',
      successDescription: 'Typical success response',
    })
    .input(v.object({ token: v.string(), user: v.optional(v.string()) }))
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  getTeamInfo: oc
    .route({
      method: 'GET',
      path: '/team.info',
      tags: ['team'],
      description: 'Gets information about the current team.',
      successDescription: 'Typical success response',
    })
    .input(v.object({ token: v.string(), team: v.optional(v.string()) }))
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema, team: ObjsTeamSchema }),
        v.description('Schema for successful response from team.info method'),
      ),
    ),
  getTeamIntegrationLogs: oc
    .route({
      method: 'GET',
      path: '/team.integrationLogs',
      tags: ['team'],
      description: 'Gets the integration logs for the current team.',
      successDescription: 'Typical success response',
    })
    .input(
      v.object({
        token: v.string(),
        app_id: v.optional(v.string()),
        change_type: v.optional(v.string()),
        count: v.optional(v.string()),
        page: v.optional(v.string()),
        service_id: v.optional(v.string()),
        user: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.strictObject({
          logs: v.pipe(
            v.array(
              v.strictObject({
                admin_app_id: v.optional(DefsAppIdSchema),
                app_id: DefsAppIdSchema,
                app_type: v.string(),
                change_type: v.string(),
                channel: v.optional(DefsChannelSchema),
                date: v.string(),
                scope: v.string(),
                service_id: v.optional(v.string()),
                service_type: v.optional(v.string()),
                user_id: DefsUserIdSchema,
                user_name: v.string(),
              }),
            ),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
          ok: DefsOkTrueSchema,
          paging: ObjsPagingSchema,
        }),
        v.description('Schema for successful response from team.integrationLogs method'),
      ),
    ),
  getTeamProfileGet: oc
    .route({
      method: 'GET',
      path: '/team.profile.get',
      tags: ['team.profile', 'team'],
      description: "Retrieve a team's profile.",
      successDescription: 'Typical success response',
    })
    .input(v.object({ token: v.string(), visibility: v.optional(v.string()) }))
    .output(
      v.pipe(
        v.strictObject({
          ok: DefsOkTrueSchema,
          profile: v.strictObject({
            fields: v.pipe(
              v.array(ObjsTeamProfileFieldSchema),
              v.check((input) => new Set(input).size === input.length),
            ),
          }),
        }),
        v.description('Schema for successful response from team.profile.get method'),
      ),
    ),
  postUsergroupsCreate: oc
    .route({
      method: 'POST',
      path: '/usergroups.create',
      tags: ['usergroups'],
      description: 'Create a User Group',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema, usergroup: ObjsSubteamSchema }),
        v.description('Schema for successful response from usergroups.create method'),
      ),
    ),
  postUsergroupsDisable: oc
    .route({
      method: 'POST',
      path: '/usergroups.disable',
      tags: ['usergroups'],
      description: 'Disable an existing User Group',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema, usergroup: ObjsSubteamSchema }),
        v.description('Schema for successful response from usergroups.disable method'),
      ),
    ),
  postUsergroupsEnable: oc
    .route({
      method: 'POST',
      path: '/usergroups.enable',
      tags: ['usergroups'],
      description: 'Enable a User Group',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema, usergroup: ObjsSubteamSchema }),
        v.description('Schema for successful response from usergroups.enable method'),
      ),
    ),
  getUsergroupsList: oc
    .route({
      method: 'GET',
      path: '/usergroups.list',
      tags: ['usergroups'],
      description: 'List all User Groups for a team',
      successDescription: 'Typical success response',
    })
    .input(
      v.object({
        include_users: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        token: v.string(),
        include_count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        include_disabled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema, usergroups: v.array(ObjsSubteamSchema) }),
        v.description('Schema for successful response from usergroups.list method'),
      ),
    ),
  postUsergroupsUpdate: oc
    .route({
      method: 'POST',
      path: '/usergroups.update',
      tags: ['usergroups'],
      description: 'Update an existing User Group',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema, usergroup: ObjsSubteamSchema }),
        v.description('Schema for successful response from usergroups.update method'),
      ),
    ),
  getUsergroupsUsersList: oc
    .route({
      method: 'GET',
      path: '/usergroups.users.list',
      tags: ['usergroups.users', 'usergroups'],
      description: 'List all users in a User Group',
      successDescription: 'Standard success response when used with a user token',
    })
    .input(
      v.object({
        token: v.string(),
        include_disabled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        usergroup: v.string(),
      }),
    )
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema, users: v.array(DefsUserIdSchema) }),
        v.description('Schema for successful response from usergroups.users.list method'),
      ),
    ),
  postUsergroupsUsersUpdate: oc
    .route({
      method: 'POST',
      path: '/usergroups.users.update',
      tags: ['usergroups.users', 'usergroups'],
      description: 'Update the list of users for a User Group',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema, usergroup: ObjsSubteamSchema }),
        v.description('Schema for successful response from usergroups.users.update method'),
      ),
    ),
  getUsersConversations: oc
    .route({
      method: 'GET',
      path: '/users.conversations',
      tags: ['users'],
      description: 'List conversations the calling user may access.',
      successDescription:
        'Typical success response with only public channels. Note how `num_members` and `is_member` are not returned like typical `conversations` objects.',
    })
    .input(
      v.object({
        token: v.optional(v.string()),
        user: v.optional(v.string()),
        types: v.optional(v.string()),
        exclude_archived: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cursor: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.looseObject({
          channels: v.pipe(
            v.array(ObjsConversationSchema),
            v.check((input) => new Set(input).size === input.length),
          ),
          ok: DefsOkTrueSchema,
          response_metadata: v.optional(v.strictObject({ next_cursor: v.string() })),
        }),
        v.description(
          'Schema for successful response from users.conversations method. Returned conversation objects do not include `num_members` or `is_member`',
        ),
      ),
    ),
  postUsersDeletePhoto: oc
    .route({
      method: 'POST',
      path: '/users.deletePhoto',
      tags: ['users'],
      description: 'Delete the user profile photo',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema }),
        v.description('Schema for successful response from users.deletePhoto method'),
      ),
    ),
  getUsersGetPresence: oc
    .route({
      method: 'GET',
      path: '/users.getPresence',
      tags: ['users'],
      description: 'Gets user presence information.',
      successDescription:
        'When requesting information for a different user, this method just returns the current presence (either `active` or `away`).',
    })
    .input(v.object({ token: v.string(), user: v.optional(v.string()) }))
    .output(
      v.pipe(
        v.looseObject({
          auto_away: v.optional(v.boolean()),
          connection_count: v.optional(v.pipe(v.number(), v.integer())),
          last_activity: v.optional(v.pipe(v.number(), v.integer())),
          manual_away: v.optional(v.boolean()),
          ok: DefsOkTrueSchema,
          online: v.optional(v.boolean()),
          presence: v.string(),
        }),
        v.description(
          'Generated from users.getPresence with shasum e7251aec575d8863f9e0eb38663ae9dc26655f65',
        ),
      ),
    ),
  getUsersIdentity: oc
    .route({
      method: 'GET',
      path: '/users.identity',
      tags: ['users'],
      description: "Get a user's identity.",
      successDescription: 'You will receive at a minimum the following information:',
    })
    .input(v.object({ token: v.optional(v.string()) }))
    .output(
      v.pipe(v.any(), v.description('Schema for successful response from users.identity method')),
    ),
  getUsersInfo: oc
    .route({
      method: 'GET',
      path: '/users.info',
      tags: ['users'],
      description: 'Gets information about a user.',
      successDescription: 'Typical success response',
    })
    .input(
      v.object({
        token: v.string(),
        include_locale: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        user: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema, user: ObjsUserSchema }),
        v.description('Schema for successful response from users.info method'),
      ),
    ),
  getUsersList: oc
    .route({
      method: 'GET',
      path: '/users.list',
      tags: ['users'],
      description: 'Lists all users in a Slack team.',
      successDescription: 'Typical success response',
    })
    .input(
      v.object({
        token: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cursor: v.optional(v.string()),
        include_locale: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.strictObject({
          cache_ts: v.pipe(v.number(), v.integer()),
          members: v.pipe(
            v.array(ObjsUserSchema),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
          ok: DefsOkTrueSchema,
          response_metadata: v.optional(ObjsResponseMetadataSchema),
        }),
        v.description('Schema for successful response from users.list method'),
      ),
    ),
  getUsersLookupByEmail: oc
    .route({
      method: 'GET',
      path: '/users.lookupByEmail',
      tags: ['users'],
      description: 'Find a user with an email address.',
      successDescription: 'Typical success response',
    })
    .input(v.object({ token: v.string(), email: v.string() }))
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema, user: ObjsUserSchema }),
        v.description('Schema for successful response from users.lookupByEmail method'),
      ),
    ),
  getUsersProfileGet: oc
    .route({
      method: 'GET',
      path: '/users.profile.get',
      tags: ['users.profile', 'users'],
      description: "Retrieves a user's profile information.",
      successDescription: 'Typical success response',
    })
    .input(
      v.object({
        token: v.string(),
        include_labels: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        user: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema, profile: ObjsUserProfileSchema }),
        v.description('Schema for successful response from users.profile.get method'),
      ),
    ),
  postUsersProfileSet: oc
    .route({
      method: 'POST',
      path: '/users.profile.set',
      tags: ['users.profile', 'users'],
      description: 'Set the profile information for a user.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({
          email_pending: v.optional(v.pipe(v.string(), v.email())),
          ok: DefsOkTrueSchema,
          profile: ObjsUserProfileSchema,
          username: v.string(),
        }),
        v.description('Schema for successful response from users.profile.set method'),
      ),
    ),
  postUsersSetActive: oc
    .route({
      method: 'POST',
      path: '/users.setActive',
      tags: ['users'],
      description: 'Marked a user as active. Deprecated and non-functional.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema }),
        v.description('Schema for successful response from users.setActive method'),
      ),
    ),
  postUsersSetPhoto: oc
    .route({
      method: 'POST',
      path: '/users.setPhoto',
      tags: ['users'],
      description: 'Set the user profile photo',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({
          ok: DefsOkTrueSchema,
          profile: v.strictObject({
            avatar_hash: v.pipe(v.string(), v.regex(/^[0-9a-f]{12}$/)),
            image_1024: v.pipe(v.string(), v.url()),
            image_192: v.pipe(v.string(), v.url()),
            image_24: v.pipe(v.string(), v.url()),
            image_32: v.pipe(v.string(), v.url()),
            image_48: v.pipe(v.string(), v.url()),
            image_512: v.pipe(v.string(), v.url()),
            image_72: v.pipe(v.string(), v.url()),
            image_original: v.pipe(v.string(), v.url()),
          }),
        }),
        v.description('Schema for successful response from users.setPhoto method'),
      ),
    ),
  postUsersSetPresence: oc
    .route({
      method: 'POST',
      path: '/users.setPresence',
      tags: ['users'],
      description: 'Manually sets user presence.',
      successDescription: 'Typical success response',
    })
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema }),
        v.description('Schema for successful response from users.setPresence method'),
      ),
    ),
  getViewsOpen: oc
    .route({
      method: 'GET',
      path: '/views.open',
      tags: ['views'],
      description: 'Open a view for a user.',
      successDescription: 'Typical success response includes the opened view payload.',
    })
    .input(v.object({ trigger_id: v.string(), view: v.string() }))
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  getViewsPublish: oc
    .route({
      method: 'GET',
      path: '/views.publish',
      tags: ['views'],
      description: 'Publish a static view for a User.',
      successDescription: 'Typical success response includes the published view payload.',
    })
    .input(v.object({ user_id: v.string(), view: v.string(), hash: v.optional(v.string()) }))
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  getViewsPush: oc
    .route({
      method: 'GET',
      path: '/views.push',
      tags: ['views'],
      description: 'Push a view onto the stack of a root view.',
      successDescription: 'Typical success response includes the pushed view payload.',
    })
    .input(v.object({ trigger_id: v.string(), view: v.string() }))
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  getViewsUpdate: oc
    .route({
      method: 'GET',
      path: '/views.update',
      tags: ['views'],
      description: 'Update an existing view.',
      successDescription: 'Typical success response includes the updated view payload.',
    })
    .input(
      v.object({
        view_id: v.optional(v.string()),
        external_id: v.optional(v.string()),
        view: v.optional(v.string()),
        hash: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  getWorkflowsStepCompleted: oc
    .route({
      method: 'GET',
      path: '/workflows.stepCompleted',
      tags: ['workflows'],
      description: "Indicate that an app's step in a workflow completed execution.",
      successDescription: 'Typical success response',
    })
    .input(v.object({ workflow_step_execute_id: v.string(), outputs: v.optional(v.string()) }))
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  getWorkflowsStepFailed: oc
    .route({
      method: 'GET',
      path: '/workflows.stepFailed',
      tags: ['workflows'],
      description: "Indicate that an app's step in a workflow failed to execute.",
      successDescription: 'Typical success response',
    })
    .input(v.object({ workflow_step_execute_id: v.string(), error: v.string() }))
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
  getWorkflowsUpdateStep: oc
    .route({
      method: 'GET',
      path: '/workflows.updateStep',
      tags: ['workflows'],
      description: 'Update the configuration for a workflow extension step.',
      successDescription: 'Typical success response',
    })
    .input(
      v.object({
        workflow_step_edit_id: v.string(),
        inputs: v.optional(v.string()),
        outputs: v.optional(v.string()),
        step_name: v.optional(v.string()),
        step_image_url: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    ),
}
