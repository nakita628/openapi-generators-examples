import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GroupSettingValueSchema, JsonSuccessBaseSchema, JsonSuccessSchema } from '../components'

const t = initTRPC.create()

export const userGroupsRouter = t.router({
  postUserGroupsCreate: t.procedure
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.strictObject({
            result: v.optional(v.any()),
            msg: v.optional(v.any()),
            ignored_parameters_unsupported: v.optional(v.any()),
            group_id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The unique ID of the created user group.\n'),
            ),
          }),
          v.metadata({ examples: [{ msg: '', result: 'success', group_id: 123 }] }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserGroupsUserGroupIdMembers: t.procedure
    .input(
      v.object({
        user_group_id: v.pipe(v.number(), v.integer()),
        direct_member_only: v.optional(v.boolean()),
      }),
    )
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.partial(
            v.strictObject({
              result: v.any(),
              msg: v.any(),
              ignored_parameters_unsupported: v.any(),
              members: v.pipe(
                v.array(v.pipe(v.number(), v.integer())),
                v.description('A list containing the user IDs of members of the user group.\n'),
              ),
            }),
          ),
          v.metadata({ examples: [{ msg: '', result: 'success', members: [10, 12] }] }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserGroupsUserGroupIdMembers: t.procedure
    .input(v.object({ user_group_id: v.pipe(v.number(), v.integer()) }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserGroupsUserGroupId: t.procedure
    .input(v.object({ user_group_id: v.pipe(v.number(), v.integer()) }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserGroups: t.procedure
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.partial(
            v.strictObject({
              result: v.any(),
              msg: v.any(),
              ignored_parameters_unsupported: v.any(),
              user_groups: v.pipe(
                v.array(
                  v.partial(
                    v.strictObject({
                      description: v.pipe(
                        v.string(),
                        v.description('The human-readable description of the user group.\n'),
                      ),
                      id: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description("The user group's integer ID.\n"),
                      ),
                      date_created: v.pipe(
                        v.nullable(v.pipe(v.number(), v.integer())),
                        v.description(
                          'The UNIX timestamp for when the user group was created, in UTC seconds.\n\nA `null` value means the user group has no recorded date, which is often\nbecause the group predates the metadata being tracked starting in Zulip 8.0,\nor because it was created via a data import tool\nor [management command][management-commands].\n\n**Changes**: New in Zulip 10.0 (feature level 292).\n\n[management-commands]: https://zulip.readthedocs.io/en/latest/production/management-commands.html\n',
                        ),
                      ),
                      creator_id: v.pipe(
                        v.nullable(v.pipe(v.number(), v.integer())),
                        v.description(
                          'The ID of the user who created this user group.\n\nA `null` value means the user group has no recorded creator, which is often\nbecause the group predates the metadata being tracked starting in Zulip 8.0,\nor because it was created via a data import tool\nor [management command][management-commands].\n\n**Changes**: New in Zulip 10.0 (feature level 292).\n\n[management-commands]: https://zulip.readthedocs.io/en/latest/production/management-commands.html\n',
                        ),
                      ),
                      members: v.pipe(
                        v.array(v.pipe(v.number(), v.integer())),
                        v.description(
                          "The integer user IDs of the user group's members, which\nare guaranteed to be non-deactivated users in the organization.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this\nlist also included deactivated users who were members of\nthe user group before being deactivated.\n",
                        ),
                      ),
                      direct_subgroup_ids: v.pipe(
                        v.array(v.pipe(v.number(), v.integer())),
                        v.description(
                          'The integer user group IDs of the direct subgroups.\n\n**Changes**: New in Zulip 6.0 (feature level 131).\nIntroduced in feature level 127 as `subgroups`, but\nclients can ignore older events as this feature level\npredates subgroups being fully implemented.\n',
                        ),
                      ),
                      name: v.pipe(v.string(), v.description('User group name.\n')),
                      is_system_group: v.pipe(
                        v.boolean(),
                        v.description(
                          'Whether the user group is a system group which cannot be\nmodified by users.\n\n**Changes**: New in Zulip 5.0 (feature level 93).\n',
                        ),
                      ),
                      can_add_members_group: v.intersect([
                        GroupSettingValueSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'A [group-setting value][setting-values] defining the set of users who\nhave permission to add members to this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 305). Previously, this\npermission was controlled by the `can_manage_group` setting.\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n',
                          ),
                        ),
                      ]),
                      can_join_group: v.intersect([
                        GroupSettingValueSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'A [group-setting value][setting-values] defining the set of users who\nhave permission to join this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 301).\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n',
                          ),
                        ),
                      ]),
                      can_leave_group: v.intersect([
                        GroupSettingValueSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'A [group-setting value][setting-values] defining the set of users who\nhave permission to leave this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 308).\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n',
                          ),
                        ),
                      ]),
                      can_manage_group: v.intersect([
                        GroupSettingValueSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'A [group-setting value][setting-values] defining the set of users who\nhave permission to [manage this user group][manage-user-groups].\n\n**Changes**: New in Zulip 10.0 (feature level 283).\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n[manage-user-groups]: /help/manage-user-groups\n',
                          ),
                        ),
                      ]),
                      can_mention_group: v.intersect([
                        GroupSettingValueSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'A [group-setting value][setting-values] defining the set of users who\nhave permission to [mention this user group][mentions].\n\n**Changes**: Before Zulip 9.0 (feature level 258), this setting was\nalways the integer form of a [group-setting value][setting-values].\n\nBefore Zulip 8.0 (feature level 198), this setting was named\n`can_mention_group_id`.\n\nNew in Zulip 8.0 (feature level 191). Previously, groups could be\nmentioned only if they were not [system groups][system-groups].\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n[mentions]: /help/mention-a-user-or-group\n',
                          ),
                        ),
                      ]),
                      can_remove_members_group: v.intersect([
                        GroupSettingValueSchema,
                        v.pipe(
                          v.any(),
                          v.description(
                            'A [group-setting value][setting-values] defining the set of users who\nhave permission to remove members from this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 324). Previously, this\npermission was controlled by the `can_manage_group` setting.\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n',
                          ),
                        ),
                      ]),
                      deactivated: v.pipe(
                        v.boolean(),
                        v.description(
                          'Whether the user group is deactivated. Deactivated groups\ncannot be used as a subgroup of another group or used for\nany other purpose.\n\n**Changes**: New in Zulip 10.0 (feature level 290).\n',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description('A list of `user_group` objects.\n'),
              ),
            }),
          ),
          v.metadata({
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
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserGroupsUserGroupIdSubgroups: t.procedure
    .input(
      v.object({
        user_group_id: v.pipe(v.number(), v.integer()),
        direct_subgroup_only: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.partial(
            v.strictObject({
              result: v.any(),
              msg: v.any(),
              ignored_parameters_unsupported: v.any(),
              subgroups: v.pipe(
                v.array(v.pipe(v.number(), v.integer())),
                v.description('A list containing the IDs of subgroups of the user group.\n'),
              ),
            }),
          ),
          v.metadata({ examples: [{ msg: '', result: 'success', subgroups: [2, 3] }] }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserGroupsUserGroupIdSubgroups: t.procedure
    .input(v.object({ user_group_id: v.pipe(v.number(), v.integer()) }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserGroupsUserGroupIdMembersUserId: t.procedure
    .input(
      v.object({
        user_group_id: v.pipe(v.number(), v.integer()),
        user_id: v.pipe(v.number(), v.integer()),
        direct_member_only: v.optional(v.boolean()),
      }),
    )
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.partial(
            v.strictObject({
              result: v.any(),
              msg: v.any(),
              ignored_parameters_unsupported: v.any(),
              is_user_group_member: v.pipe(
                v.boolean(),
                v.description('Whether the user is member of user group.\n'),
              ),
            }),
          ),
          v.metadata({ examples: [{ msg: '', result: 'success', is_user_group_member: false }] }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserGroupsUserGroupIdDeactivate: t.procedure
    .input(v.object({ user_group_id: v.pipe(v.number(), v.integer()) }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
