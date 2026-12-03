import { os } from '@orpc/server'
import * as z from 'zod'
import { GroupSettingValueSchema, JsonSuccessBaseSchema, JsonSuccessSchema } from '../components'

export const postUserGroupsCreate = os
  .route({
    method: 'POST',
    path: '/user_groups/create',
    tags: ['users'],
    summary: 'Create a user group',
    description:
      'Create a new [user group](/help/user-groups).\n\n**Changes**: Prior to Zulip 12.0 (feature level 496), bot\nusers were not permitted to call this endpoint.\n',
    successDescription:
      'A success response containing the unique ID of the user group.\nThis field provides a straightforward way to reference the\nnewly created user group.\n\n**Changes**: New in Zulip 10.0 (feature level 317).\n',
  })
  .output(
    z.intersection(
      JsonSuccessBaseSchema,
      z
        .strictObject({
          result: z.any().exactOptional(),
          msg: z.any().exactOptional(),
          ignored_parameters_unsupported: z.any().exactOptional(),
          group_id: z.int().meta({ description: 'The unique ID of the created user group.\n' }),
        })
        .meta({ examples: [{ msg: '', result: 'success', group_id: 123 }] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserGroupsUserGroupIdMembers = os
  .route({
    method: 'GET',
    path: '/user_groups/{user_group_id}/members',
    tags: ['users'],
    summary: 'Get user group members',
    description:
      'Get the members of a [user group](/help/user-groups).\n\n**Changes**: Prior to Zulip 12.0 (feature level 496), bot\nusers were not permitted to call this endpoint.\n\nNew in Zulip 6.0 (feature level 127).\n',
    successDescription: 'Success',
  })
  .input(
    z.object({
      user_group_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      direct_member_only: z.stringbool().exactOptional(),
    }),
  )
  .output(
    z.intersection(
      JsonSuccessBaseSchema,
      z
        .strictObject({
          result: z.any().exactOptional(),
          msg: z.any().exactOptional(),
          ignored_parameters_unsupported: z.any().exactOptional(),
          members: z
            .array(z.int())
            .meta({ description: 'A list containing the user IDs of members of the user group.\n' })
            .exactOptional(),
        })
        .meta({ examples: [{ msg: '', result: 'success', members: [10, 12] }] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserGroupsUserGroupIdMembers = os
  .route({
    method: 'POST',
    path: '/user_groups/{user_group_id}/members',
    tags: ['users'],
    summary: 'Update user group members',
    description:
      'Update the members of a [user group](/help/user-groups). The\nuser IDs must correspond to non-deactivated users.\n\n**Changes**: Prior to Zulip 12.0 (feature level 496), bot\nusers were not permitted to call this endpoint.\n\nPrior to Zulip 11.0 (feature level 391), members\ncould not be added or removed from a deactivated group.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), group memberships of\ndeactivated users were visible to the API and could be edited via this endpoint.\n',
    successDescription: 'Success.',
  })
  .input(
    z.object({
      user_group_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUserGroupsUserGroupId = os
  .route({
    method: 'PATCH',
    path: '/user_groups/{user_group_id}',
    tags: ['users'],
    summary: 'Update a user group',
    description:
      'Update the name, description or any of the permission settings\nof a [user group](/help/user-groups).\n\nThis endpoint is also used to reactivate a user group.\n\nNote that while permissions settings of deactivated groups can\nbe edited by this API endpoint, and those permissions settings\ndo affect the ability to modify the deactivated group and its\nmembership, the deactivated group itself cannot be mentioned\nor used in the value of any permission without first being reactivated.\n\n**Changes**: Prior to Zulip 12.0 (feature level 496), bot\nusers were not permitted to call this endpoint.\n\nStarting with Zulip 11.0 (feature level 386), this\nendpoint can be used to reactivate a user group.\n\nPrior to Zulip 10.0 (feature level 340), only the name field\nof deactivated groups could be modified.\n',
    successDescription: 'Success.',
  })
  .input(
    z.object({
      user_group_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserGroups = os
  .route({
    method: 'GET',
    path: '/user_groups',
    tags: ['users'],
    summary: 'Get user groups',
    description:
      'Fetches all of the user groups in the organization.\n\n!!! warn ""\n\n    **Note**: This endpoint is not available to\n    [guest users](/help/user-roles).\n\n**Changes**: Prior to Zulip 12.0 (feature level 496), bot\nusers were not permitted to call this endpoint.\n',
    successDescription: 'Success.',
  })
  .output(
    z.intersection(
      JsonSuccessBaseSchema,
      z
        .strictObject({
          result: z.any().exactOptional(),
          msg: z.any().exactOptional(),
          ignored_parameters_unsupported: z.any().exactOptional(),
          user_groups: z
            .array(
              z.strictObject({
                description: z
                  .string()
                  .meta({ description: 'The human-readable description of the user group.\n' })
                  .exactOptional(),
                id: z.int().meta({ description: "The user group's integer ID.\n" }).exactOptional(),
                date_created: z
                  .int()
                  .nullable()
                  .meta({
                    description:
                      'The UNIX timestamp for when the user group was created, in UTC seconds.\n\nA `null` value means the user group has no recorded date, which is often\nbecause the group predates the metadata being tracked starting in Zulip 8.0,\nor because it was created via a data import tool\nor [management command][management-commands].\n\n**Changes**: New in Zulip 10.0 (feature level 292).\n\n[management-commands]: https://zulip.readthedocs.io/en/latest/production/management-commands.html\n',
                  })
                  .exactOptional(),
                creator_id: z
                  .int()
                  .nullable()
                  .meta({
                    description:
                      'The ID of the user who created this user group.\n\nA `null` value means the user group has no recorded creator, which is often\nbecause the group predates the metadata being tracked starting in Zulip 8.0,\nor because it was created via a data import tool\nor [management command][management-commands].\n\n**Changes**: New in Zulip 10.0 (feature level 292).\n\n[management-commands]: https://zulip.readthedocs.io/en/latest/production/management-commands.html\n',
                  })
                  .exactOptional(),
                members: z
                  .array(z.int())
                  .meta({
                    description:
                      "The integer user IDs of the user group's members, which\nare guaranteed to be non-deactivated users in the organization.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this\nlist also included deactivated users who were members of\nthe user group before being deactivated.\n",
                  })
                  .exactOptional(),
                direct_subgroup_ids: z
                  .array(z.int())
                  .meta({
                    description:
                      'The integer user group IDs of the direct subgroups.\n\n**Changes**: New in Zulip 6.0 (feature level 131).\nIntroduced in feature level 127 as `subgroups`, but\nclients can ignore older events as this feature level\npredates subgroups being fully implemented.\n',
                  })
                  .exactOptional(),
                name: z.string().meta({ description: 'User group name.\n' }).exactOptional(),
                is_system_group: z
                  .boolean()
                  .meta({
                    description:
                      'Whether the user group is a system group which cannot be\nmodified by users.\n\n**Changes**: New in Zulip 5.0 (feature level 93).\n',
                  })
                  .exactOptional(),
                can_add_members_group: z
                  .intersection(
                    GroupSettingValueSchema,
                    z
                      .any()
                      .meta({
                        description:
                          'A [group-setting value][setting-values] defining the set of users who\nhave permission to add members to this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 305). Previously, this\npermission was controlled by the `can_manage_group` setting.\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n',
                      }),
                  )
                  .exactOptional(),
                can_join_group: z
                  .intersection(
                    GroupSettingValueSchema,
                    z
                      .any()
                      .meta({
                        description:
                          'A [group-setting value][setting-values] defining the set of users who\nhave permission to join this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 301).\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n',
                      }),
                  )
                  .exactOptional(),
                can_leave_group: z
                  .intersection(
                    GroupSettingValueSchema,
                    z
                      .any()
                      .meta({
                        description:
                          'A [group-setting value][setting-values] defining the set of users who\nhave permission to leave this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 308).\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n',
                      }),
                  )
                  .exactOptional(),
                can_manage_group: z
                  .intersection(
                    GroupSettingValueSchema,
                    z
                      .any()
                      .meta({
                        description:
                          'A [group-setting value][setting-values] defining the set of users who\nhave permission to [manage this user group][manage-user-groups].\n\n**Changes**: New in Zulip 10.0 (feature level 283).\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n[manage-user-groups]: /help/manage-user-groups\n',
                      }),
                  )
                  .exactOptional(),
                can_mention_group: z
                  .intersection(
                    GroupSettingValueSchema,
                    z
                      .any()
                      .meta({
                        description:
                          'A [group-setting value][setting-values] defining the set of users who\nhave permission to [mention this user group][mentions].\n\n**Changes**: Before Zulip 9.0 (feature level 258), this setting was\nalways the integer form of a [group-setting value][setting-values].\n\nBefore Zulip 8.0 (feature level 198), this setting was named\n`can_mention_group_id`.\n\nNew in Zulip 8.0 (feature level 191). Previously, groups could be\nmentioned only if they were not [system groups][system-groups].\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n[mentions]: /help/mention-a-user-or-group\n',
                      }),
                  )
                  .exactOptional(),
                can_remove_members_group: z
                  .intersection(
                    GroupSettingValueSchema,
                    z
                      .any()
                      .meta({
                        description:
                          'A [group-setting value][setting-values] defining the set of users who\nhave permission to remove members from this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 324). Previously, this\npermission was controlled by the `can_manage_group` setting.\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n',
                      }),
                  )
                  .exactOptional(),
                deactivated: z
                  .boolean()
                  .meta({
                    description:
                      'Whether the user group is deactivated. Deactivated groups\ncannot be used as a subgroup of another group or used for\nany other purpose.\n\n**Changes**: New in Zulip 10.0 (feature level 290).\n',
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'A list of `user_group` objects.\n' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              msg: '',
              result: 'success',
              user_groups: [
                {
                  description: 'Owners of this organization',
                  id: 1,
                  creator_id: null,
                  date_created: null,
                  name: 'role:owners',
                  members: [1],
                  direct_subgroup_ids: [],
                  is_system_group: true,
                  can_add_members_group: 16,
                  can_join_group: 16,
                  can_leave_group: 15,
                  can_manage_group: 16,
                  can_mention_group: 11,
                  can_remove_members_group: 16,
                },
                {
                  description: 'Administrators of this organization, including owners',
                  id: 2,
                  creator_id: null,
                  date_created: null,
                  name: 'role:administrators',
                  members: [2],
                  direct_subgroup_ids: [1],
                  is_system_group: true,
                  can_add_members_group: 17,
                  can_join_group: 17,
                  can_leave_group: 15,
                  can_manage_group: 17,
                  can_mention_group: 12,
                  can_remove_members_group: 16,
                },
                {
                  description: 'Characters of Hamlet',
                  id: 3,
                  creator_id: null,
                  date_created: 1717484476,
                  name: 'hamletcharacters',
                  members: [3, 4],
                  direct_subgroup_ids: [],
                  is_system_group: false,
                  can_add_members_group: 20,
                  can_join_group: 20,
                  can_leave_group: 15,
                  can_manage_group: 20,
                  can_mention_group: 13,
                  can_remove_members_group: 16,
                },
              ],
            },
          ],
        }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserGroupsUserGroupIdSubgroups = os
  .route({
    method: 'GET',
    path: '/user_groups/{user_group_id}/subgroups',
    tags: ['users'],
    summary: 'Get subgroups of a user group',
    description:
      'Get the subgroups of a [user group](/help/user-groups).\n\n**Changes**: Prior to Zulip 12.0 (feature level 496), bot\nusers were not permitted to call this endpoint.\n\nNew in Zulip 6.0 (feature level 127).\n',
    successDescription: 'Success',
  })
  .input(
    z.object({
      user_group_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      direct_subgroup_only: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(
    z.intersection(
      JsonSuccessBaseSchema,
      z
        .strictObject({
          result: z.any().exactOptional(),
          msg: z.any().exactOptional(),
          ignored_parameters_unsupported: z.any().exactOptional(),
          subgroups: z
            .array(z.int())
            .meta({ description: 'A list containing the IDs of subgroups of the user group.\n' })
            .exactOptional(),
        })
        .meta({ examples: [{ msg: '', result: 'success', subgroups: [2, 3] }] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserGroupsUserGroupIdSubgroups = os
  .route({
    method: 'POST',
    path: '/user_groups/{user_group_id}/subgroups',
    tags: ['users'],
    summary: 'Update subgroups of a user group',
    description:
      'Update the subgroups of a [user group](/help/user-groups).\n\n**Changes**: Prior to Zulip 12.0 (feature level 496), bot\nusers were not permitted to call this endpoint.\n\nPrior to Zulip 11.0 (feature level 391), subgroups\ncould not be added or removed from a deactivated group.\n\nNew in Zulip 6.0 (feature level 127).\n',
    successDescription: 'Success.',
  })
  .input(
    z.object({
      user_group_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserGroupsUserGroupIdMembersUserId = os
  .route({
    method: 'GET',
    path: '/user_groups/{user_group_id}/members/{user_id}',
    tags: ['users'],
    summary: 'Get user group membership status',
    description:
      'Check whether a user is member of user group.\n\n**Changes**: Prior to Zulip 12.0 (feature level 496), bot\nusers were not permitted to call this endpoint.\n\nPrior to Zulip 12.0 (feature level 458), this endpoint\ndid not support querying group membership of bot users.\n\nPrior to Zulip 10.0 (feature level 303),\nthis would return true when passed a deactivated user\nwho was a member of the user group before being deactivated.\n\nNew in Zulip 6.0 (feature level 127).\n',
    successDescription: 'Success',
  })
  .input(
    z.object({
      user_group_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      user_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      direct_member_only: z.stringbool().exactOptional(),
    }),
  )
  .output(
    z.intersection(
      JsonSuccessBaseSchema,
      z
        .strictObject({
          result: z.any().exactOptional(),
          msg: z.any().exactOptional(),
          ignored_parameters_unsupported: z.any().exactOptional(),
          is_user_group_member: z
            .boolean()
            .meta({ description: 'Whether the user is member of user group.\n' })
            .exactOptional(),
        })
        .meta({ examples: [{ msg: '', result: 'success', is_user_group_member: false }] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserGroupsUserGroupIdDeactivate = os
  .route({
    method: 'POST',
    path: '/user_groups/{user_group_id}/deactivate',
    tags: ['users'],
    summary: 'Deactivate a user group',
    description:
      'Deactivate a user group. Deactivated user groups cannot be\nused for mentions, permissions, or any other purpose, but can\nbe reactivated or renamed.\n\nDeactivating user groups is preferable to deleting them from\nthe database, since the deactivation model allows audit logs\nof changes to sensitive group-valued permissions to be\nmaintained.\n\n**Changes**: New in Zulip 10.0 (feature level 290).\n',
    successDescription: 'Success.',
  })
  .input(
    z.object({
      user_group_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
