import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ExportedInstanceGroupSchema,
  InstanceGroupSchema,
  InstanceGroupWithWorkspacesSchema,
} from '../components'

const t = initTRPC.create()

export const groupsRouter = t.router({
  getGroupsList: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(InstanceGroupSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsListWithWorkspaces: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(InstanceGroupWithWorkspacesSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGetName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(InstanceGroupWithWorkspacesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          summary: Schema.optionalKey(Schema.String),
          external_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'IdP group the SSO groups claim links this group to: a group id or a full path such as /operators/network-team. Blank or omitted leaves it unlinked.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsUpdateName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          new_summary: Schema.String,
          instance_role: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "Instance-level role for group members. 'superadmin', 'devops', 'user' or empty to clear.",
            }),
          ),
          external_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'IdP group the SSO groups claim links this group to: a group id or a full path such as /operators/network-team. Omitted keeps the current link, blank clears it. Refused on a group SCIM provisioned.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsDeleteName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsAdduserName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, email: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsRemoveuserName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, email: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsExport: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ExportedInstanceGroupSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsOverwrite: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(ExportedInstanceGroupSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
