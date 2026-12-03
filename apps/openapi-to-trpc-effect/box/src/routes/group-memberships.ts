import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GroupMembershipSchema } from '../components'

const t = initTRPC.create()

export const groupMembershipsRouter = t.router({
  postGroupMemberships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
          user: Schema.Struct({
            id: Schema.String.annotate({
              description: 'The ID of the user to add to the group.',
              jsonSchemaExamples: ['1434325'],
            }),
          }).annotate({ description: 'The user to add to the group.' }),
          group: Schema.Struct({
            id: Schema.String.annotate({
              description: 'The ID of the group to add the user to.',
              jsonSchemaExamples: ['4545523'],
            }),
          }).annotate({ description: 'The group to add the user to.' }),
          role: Schema.optionalKey(
            Schema.Literals(['member', 'admin']).annotate({
              description: 'The role of the user in the group.',
              jsonSchemaExamples: ['member'],
            }),
          ),
          configurable_permissions: Schema.optionalKey(
            Schema.NullOr(
              Schema.Record(
                Schema.String,
                Schema.Boolean.annotate({
                  description: 'A key value pair of custom permissions.',
                  jsonSchemaExamples: [true],
                }),
              ),
            ).annotate({
              description:
                'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of `null` for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
              jsonSchemaExamples: [{ can_run_reports: true }],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupMembershipSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupMembershipsGroupMembershipId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_membership_id: Schema.String,
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupMembershipSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupMembershipsGroupMembershipId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_membership_id: Schema.String,
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
          role: Schema.optionalKey(
            Schema.Literals(['member', 'admin']).annotate({
              description: 'The role of the user in the group.',
              jsonSchemaExamples: ['member'],
            }),
          ),
          configurable_permissions: Schema.optionalKey(
            Schema.NullOr(
              Schema.Record(
                Schema.String,
                Schema.Boolean.annotate({
                  description: 'A key value pair of custom permissions.',
                  jsonSchemaExamples: [true],
                }),
              ),
            ).annotate({
              description:
                'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of `null` for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
              jsonSchemaExamples: [{ can_run_reports: true }],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupMembershipSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupMembershipsGroupMembershipId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ group_membership_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
