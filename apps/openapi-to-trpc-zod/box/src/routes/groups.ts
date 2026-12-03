import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        filter_term: z.string().exactOptional(),
        fields: z.array(z.string()).exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
      }),
    )
    .output(GroupsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroups: t.procedure
    .input(
      z.object({
        fields: z.array(z.string()).exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The name of the new group to be created. This name must be unique\nwithin the enterprise.',
            examples: ['Customer Support'],
          }),
        provenance: z
          .string()
          .max(255)
          .meta({
            description:
              'Keeps track of which external source this group is\ncoming, for example `Active Directory`, or `Okta`.\n\nSetting this will also prevent Box admins from editing\nthe group name and its members directly via the Box\nweb application.\n\nThis is desirable for one-way syncing of groups.',
            examples: ['Active Directory'],
          })
          .exactOptional(),
        external_sync_identifier: z
          .string()
          .meta({
            description:
              'An arbitrary identifier that can be used by\nexternal group sync tools to link this Box Group to\nan external group.\n\nExample values of this field\ncould be an **Active Directory Object ID** or a **Google\nGroup ID**.\n\nWe recommend you use of this field in\norder to avoid issues when group names are updated in\neither Box or external systems.',
            examples: ['AD:123456'],
          })
          .exactOptional(),
        description: z
          .string()
          .max(255)
          .meta({
            description: 'A human readable description of the group.',
            examples: ['"Customer Support Group - as imported from Active Directory"'],
          })
          .exactOptional(),
        invitability_level: z
          .enum(['admins_only', 'admins_and_members', 'all_managed_users'])
          .meta({
            description:
              "Specifies who can invite the group to collaborate\non folders.\n\nWhen set to `admins_only` the enterprise admin, co-admins,\nand the group's admin can invite the group.\n\nWhen set to `admins_and_members` all the admins listed\nabove and group members can invite the group.\n\nWhen set to `all_managed_users` all managed users in the\nenterprise can invite the group.",
            examples: ['admins_only'],
          })
          .exactOptional(),
        member_viewability_level: z
          .enum(['admins_only', 'admins_and_members', 'all_managed_users'])
          .meta({
            description:
              "Specifies who can see the members of the group.\n\n* `admins_only` - the enterprise admin, co-admins, group's\n  group admin.\n* `admins_and_members` - all admins and group members.\n* `all_managed_users` - all managed users in the\n  enterprise.",
            examples: ['admins_only'],
          })
          .exactOptional(),
      }),
    )
    .output(GroupFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsTerminateSessions: t.procedure
    .input(
      z.object({
        group_ids: z
          .array(z.string())
          .meta({ description: 'A list of group IDs.', examples: [['123456', '456789']] }),
      }),
    )
    .output(SessionTerminationMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupId: t.procedure
    .input(z.object({ group_id: z.string(), fields: z.array(z.string()).exactOptional() }))
    .output(GroupFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsGroupId: t.procedure
    .input(
      z.object({
        group_id: z.string(),
        fields: z.array(z.string()).exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The name of the new group to be created. Must be unique within the\nenterprise.',
            examples: ['Customer Support'],
          })
          .exactOptional(),
        provenance: z
          .string()
          .max(255)
          .meta({
            description:
              'Keeps track of which external source this group is\ncoming, for example `Active Directory`, or `Okta`.\n\nSetting this will also prevent Box admins from editing\nthe group name and its members directly via the Box\nweb application.\n\nThis is desirable for one-way syncing of groups.',
            examples: ['Active Directory'],
          })
          .exactOptional(),
        external_sync_identifier: z
          .string()
          .meta({
            description:
              'An arbitrary identifier that can be used by\nexternal group sync tools to link this Box Group to\nan external group.\n\nExample values of this field\ncould be an **Active Directory Object ID** or a **Google\nGroup ID**.\n\nWe recommend you use of this field in\norder to avoid issues when group names are updated in\neither Box or external systems.',
            examples: ['AD:123456'],
          })
          .exactOptional(),
        description: z
          .string()
          .max(255)
          .meta({
            description: 'A human readable description of the group.',
            examples: ['"Customer Support Group - as imported from Active Directory"'],
          })
          .exactOptional(),
        invitability_level: z
          .enum(['admins_only', 'admins_and_members', 'all_managed_users'])
          .meta({
            description:
              "Specifies who can invite the group to collaborate\non folders.\n\nWhen set to `admins_only` the enterprise admin, co-admins,\nand the group's admin can invite the group.\n\nWhen set to `admins_and_members` all the admins listed\nabove and group members can invite the group.\n\nWhen set to `all_managed_users` all managed users in the\nenterprise can invite the group.",
            examples: ['admins_only'],
          })
          .exactOptional(),
        member_viewability_level: z
          .enum(['admins_only', 'admins_and_members', 'all_managed_users'])
          .meta({
            description:
              "Specifies who can see the members of the group.\n\n* `admins_only` - the enterprise admin, co-admins, group's\n  group admin.\n* `admins_and_members` - all admins and group members.\n* `all_managed_users` - all managed users in the\n  enterprise.",
            examples: ['admins_only'],
          })
          .exactOptional(),
      }),
    )
    .output(GroupFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsGroupId: t.procedure.input(z.object({ group_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGroupsGroupIdMemberships: t.procedure
    .input(
      z.object({
        group_id: z.string(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
      }),
    )
    .output(GroupMembershipsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdCollaborations: t.procedure
    .input(
      z.object({
        group_id: z.string(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
      }),
    )
    .output(CollaborationsOffsetPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
