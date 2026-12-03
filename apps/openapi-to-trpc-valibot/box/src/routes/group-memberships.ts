import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GroupMembershipSchema } from '../components'

const t = initTRPC.create()

export const groupMembershipsRouter = t.router({
  postGroupMemberships: t.procedure
    .input(
      v.object({
        fields: v.optional(v.array(v.string())),
        user: v.pipe(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of the user to add to the group.'),
              v.metadata({ examples: ['1434325'] }),
            ),
          }),
          v.description('The user to add to the group.'),
        ),
        group: v.pipe(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of the group to add the user to.'),
              v.metadata({ examples: ['4545523'] }),
            ),
          }),
          v.description('The group to add the user to.'),
        ),
        role: v.optional(
          v.pipe(
            v.picklist(['member', 'admin']),
            v.description('The role of the user in the group.'),
            v.metadata({ examples: ['member'] }),
          ),
        ),
        configurable_permissions: v.optional(
          v.pipe(
            v.nullable(
              v.record(
                v.string(),
                v.pipe(
                  v.boolean(),
                  v.description('A key value pair of custom permissions.'),
                  v.metadata({ examples: [true] }),
                ),
              ),
            ),
            v.description(
              'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of `null` for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
            ),
            v.metadata({ examples: [{ can_run_reports: true }] }),
          ),
        ),
      }),
    )
    .output(GroupMembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupMembershipsGroupMembershipId: t.procedure
    .input(v.object({ group_membership_id: v.string(), fields: v.optional(v.array(v.string())) }))
    .output(GroupMembershipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupMembershipsGroupMembershipId: t.procedure
    .input(
      v.object({
        group_membership_id: v.string(),
        fields: v.optional(v.array(v.string())),
        role: v.optional(
          v.pipe(
            v.picklist(['member', 'admin']),
            v.description('The role of the user in the group.'),
            v.metadata({ examples: ['member'] }),
          ),
        ),
        configurable_permissions: v.optional(
          v.pipe(
            v.nullable(
              v.record(
                v.string(),
                v.pipe(
                  v.boolean(),
                  v.description('A key value pair of custom permissions.'),
                  v.metadata({ examples: [true] }),
                ),
              ),
            ),
            v.description(
              'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of `null` for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
            ),
            v.metadata({ examples: [{ can_run_reports: true }] }),
          ),
        ),
      }),
    )
    .output(GroupMembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupMembershipsGroupMembershipId: t.procedure
    .input(v.object({ group_membership_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
