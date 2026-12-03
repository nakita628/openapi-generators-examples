import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ExportedInstanceGroupSchema,
  InstanceGroupSchema,
  InstanceGroupWithWorkspacesSchema,
} from '../components'

const t = initTRPC.create()

export const groupsRouter = t.router({
  getGroupsList: t.procedure.output(v.array(InstanceGroupSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGroupsListWithWorkspaces: t.procedure
    .output(v.array(InstanceGroupWithWorkspacesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGetName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(InstanceGroupWithWorkspacesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsCreate: t.procedure
    .input(
      v.object({
        name: v.string(),
        summary: v.optional(v.string()),
        external_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'IdP group the SSO groups claim links this group to: a group id or a full path such as /operators/network-team. Blank or omitted leaves it unlinked.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsUpdateName: t.procedure
    .input(
      v.object({
        name: v.string(),
        new_summary: v.string(),
        instance_role: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "Instance-level role for group members. 'superadmin', 'devops', 'user' or empty to clear.",
            ),
          ),
        ),
        external_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'IdP group the SSO groups claim links this group to: a group id or a full path such as /operators/network-team. Omitted keeps the current link, blank clears it. Refused on a group SCIM provisioned.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsDeleteName: t.procedure.input(v.object({ name: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postGroupsAdduserName: t.procedure
    .input(v.object({ name: v.string(), email: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsRemoveuserName: t.procedure
    .input(v.object({ name: v.string(), email: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsExport: t.procedure.output(v.array(ExportedInstanceGroupSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postGroupsOverwrite: t.procedure.input(v.array(ExportedInstanceGroupSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
