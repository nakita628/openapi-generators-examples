import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CollaborationsOffsetPaginatedSchema,
  GroupFullSchema,
  GroupMembershipsSchema,
  GroupsSchema,
  SessionTerminationMessageSchema,
} from '../components'

const t = initTRPC.create()

export const groupsRouter = t.router({
  getGroups: t.procedure
    .input(
      v.object({
        filter_term: v.optional(v.string()),
        fields: v.optional(v.array(v.string())),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          0n,
        ),
      }),
    )
    .output(GroupsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroups: t.procedure
    .input(
      v.object({
        fields: v.optional(v.array(v.string())),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the new group to be created. This name must be unique\nwithin the enterprise.',
          ),
          v.metadata({ examples: ['Customer Support'] }),
        ),
        provenance: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description(
              'Keeps track of which external source this group is\ncoming, for example `Active Directory`, or `Okta`.\n\nSetting this will also prevent Box admins from editing\nthe group name and its members directly via the Box\nweb application.\n\nThis is desirable for one-way syncing of groups.',
            ),
            v.metadata({ examples: ['Active Directory'] }),
          ),
        ),
        external_sync_identifier: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An arbitrary identifier that can be used by\nexternal group sync tools to link this Box Group to\nan external group.\n\nExample values of this field\ncould be an **Active Directory Object ID** or a **Google\nGroup ID**.\n\nWe recommend you use of this field in\norder to avoid issues when group names are updated in\neither Box or external systems.',
            ),
            v.metadata({ examples: ['AD:123456'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('A human readable description of the group.'),
            v.metadata({
              examples: ['"Customer Support Group - as imported from Active Directory"'],
            }),
          ),
        ),
        invitability_level: v.optional(
          v.pipe(
            v.picklist(['admins_only', 'admins_and_members', 'all_managed_users']),
            v.description(
              "Specifies who can invite the group to collaborate\non folders.\n\nWhen set to `admins_only` the enterprise admin, co-admins,\nand the group's admin can invite the group.\n\nWhen set to `admins_and_members` all the admins listed\nabove and group members can invite the group.\n\nWhen set to `all_managed_users` all managed users in the\nenterprise can invite the group.",
            ),
            v.metadata({ examples: ['admins_only'] }),
          ),
        ),
        member_viewability_level: v.optional(
          v.pipe(
            v.picklist(['admins_only', 'admins_and_members', 'all_managed_users']),
            v.description(
              "Specifies who can see the members of the group.\n\n* `admins_only` - the enterprise admin, co-admins, group's\n  group admin.\n* `admins_and_members` - all admins and group members.\n* `all_managed_users` - all managed users in the\n  enterprise.",
            ),
            v.metadata({ examples: ['admins_only'] }),
          ),
        ),
      }),
    )
    .output(GroupFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsTerminateSessions: t.procedure
    .input(
      v.object({
        group_ids: v.pipe(
          v.array(v.string()),
          v.description('A list of group IDs.'),
          v.metadata({ examples: [['123456', '456789']] }),
        ),
      }),
    )
    .output(SessionTerminationMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupId: t.procedure
    .input(v.object({ group_id: v.string(), fields: v.optional(v.array(v.string())) }))
    .output(GroupFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsGroupId: t.procedure
    .input(
      v.object({
        group_id: v.string(),
        fields: v.optional(v.array(v.string())),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the new group to be created. Must be unique within the\nenterprise.',
            ),
            v.metadata({ examples: ['Customer Support'] }),
          ),
        ),
        provenance: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description(
              'Keeps track of which external source this group is\ncoming, for example `Active Directory`, or `Okta`.\n\nSetting this will also prevent Box admins from editing\nthe group name and its members directly via the Box\nweb application.\n\nThis is desirable for one-way syncing of groups.',
            ),
            v.metadata({ examples: ['Active Directory'] }),
          ),
        ),
        external_sync_identifier: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An arbitrary identifier that can be used by\nexternal group sync tools to link this Box Group to\nan external group.\n\nExample values of this field\ncould be an **Active Directory Object ID** or a **Google\nGroup ID**.\n\nWe recommend you use of this field in\norder to avoid issues when group names are updated in\neither Box or external systems.',
            ),
            v.metadata({ examples: ['AD:123456'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('A human readable description of the group.'),
            v.metadata({
              examples: ['"Customer Support Group - as imported from Active Directory"'],
            }),
          ),
        ),
        invitability_level: v.optional(
          v.pipe(
            v.picklist(['admins_only', 'admins_and_members', 'all_managed_users']),
            v.description(
              "Specifies who can invite the group to collaborate\non folders.\n\nWhen set to `admins_only` the enterprise admin, co-admins,\nand the group's admin can invite the group.\n\nWhen set to `admins_and_members` all the admins listed\nabove and group members can invite the group.\n\nWhen set to `all_managed_users` all managed users in the\nenterprise can invite the group.",
            ),
            v.metadata({ examples: ['admins_only'] }),
          ),
        ),
        member_viewability_level: v.optional(
          v.pipe(
            v.picklist(['admins_only', 'admins_and_members', 'all_managed_users']),
            v.description(
              "Specifies who can see the members of the group.\n\n* `admins_only` - the enterprise admin, co-admins, group's\n  group admin.\n* `admins_and_members` - all admins and group members.\n* `all_managed_users` - all managed users in the\n  enterprise.",
            ),
            v.metadata({ examples: ['admins_only'] }),
          ),
        ),
      }),
    )
    .output(GroupFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupId: t.procedure.input(v.object({ group_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGroupsGroupIdMemberships: t.procedure
    .input(
      v.object({
        group_id: v.string(),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          0n,
        ),
      }),
    )
    .output(GroupMembershipsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdCollaborations: t.procedure
    .input(
      v.object({
        group_id: v.string(),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          0n,
        ),
      }),
    )
    .output(CollaborationsOffsetPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
