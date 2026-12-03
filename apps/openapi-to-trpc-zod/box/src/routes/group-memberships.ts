import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GroupMembershipSchema } from '../components'

const t = initTRPC.create()

export const groupMembershipsRouter = t.router({
  postGroupMemberships: t.procedure
    .input(
      z.object({
        fields: z.array(z.string()).exactOptional(),
        user: z
          .object({
            id: z
              .string()
              .meta({
                description: 'The ID of the user to add to the group.',
                examples: ['1434325'],
              }),
          })
          .meta({ description: 'The user to add to the group.' }),
        group: z
          .object({
            id: z
              .string()
              .meta({
                description: 'The ID of the group to add the user to.',
                examples: ['4545523'],
              }),
          })
          .meta({ description: 'The group to add the user to.' }),
        role: z
          .enum(['member', 'admin'])
          .meta({ description: 'The role of the user in the group.', examples: ['member'] })
          .exactOptional(),
        configurable_permissions: z
          .record(
            z.string(),
            z
              .boolean()
              .meta({ description: 'A key value pair of custom permissions.', examples: [true] }),
          )
          .nullable()
          .meta({
            description:
              'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of `null` for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
            examples: [{ can_run_reports: true }],
          })
          .exactOptional(),
      }),
    )
    .output(GroupMembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupMembershipsGroupMembershipId: t.procedure
    .input(
      z.object({ group_membership_id: z.string(), fields: z.array(z.string()).exactOptional() }),
    )
    .output(GroupMembershipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupMembershipsGroupMembershipId: t.procedure
    .input(
      z.object({
        group_membership_id: z.string(),
        fields: z.array(z.string()).exactOptional(),
        role: z
          .enum(['member', 'admin'])
          .meta({ description: 'The role of the user in the group.', examples: ['member'] })
          .exactOptional(),
        configurable_permissions: z
          .record(
            z.string(),
            z
              .boolean()
              .meta({ description: 'A key value pair of custom permissions.', examples: [true] }),
          )
          .nullable()
          .meta({
            description:
              'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of `null` for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
            examples: [{ can_run_reports: true }],
          })
          .exactOptional(),
      }),
    )
    .output(GroupMembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupMembershipsGroupMembershipId: t.procedure
    .input(z.object({ group_membership_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
