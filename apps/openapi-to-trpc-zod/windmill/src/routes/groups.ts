import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ExportedInstanceGroupSchema,
  InstanceGroupSchema,
  InstanceGroupWithWorkspacesSchema,
} from '../components'

const t = initTRPC.create()

export const groupsRouter = t.router({
  getGroupsList: t.procedure.output(z.array(InstanceGroupSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGroupsListWithWorkspaces: t.procedure
    .output(z.array(InstanceGroupWithWorkspacesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGetName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(InstanceGroupWithWorkspacesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsCreate: t.procedure
    .input(
      z.object({
        name: z.string(),
        summary: z.string().exactOptional(),
        external_id: z
          .string()
          .meta({
            description:
              'IdP group the SSO groups claim links this group to: a group id or a full path such as /operators/network-team. Blank or omitted leaves it unlinked.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsUpdateName: t.procedure
    .input(
      z.object({
        name: z.string(),
        new_summary: z.string(),
        instance_role: z
          .string()
          .nullable()
          .meta({
            description:
              "Instance-level role for group members. 'superadmin', 'devops', 'user' or empty to clear.",
          })
          .exactOptional(),
        external_id: z
          .string()
          .meta({
            description:
              'IdP group the SSO groups claim links this group to: a group id or a full path such as /operators/network-team. Omitted keeps the current link, blank clears it. Refused on a group SCIM provisioned.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsDeleteName: t.procedure.input(z.object({ name: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postGroupsAdduserName: t.procedure
    .input(z.object({ name: z.string(), email: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsRemoveuserName: t.procedure
    .input(z.object({ name: z.string(), email: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsExport: t.procedure.output(z.array(ExportedInstanceGroupSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postGroupsOverwrite: t.procedure.input(z.array(ExportedInstanceGroupSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
