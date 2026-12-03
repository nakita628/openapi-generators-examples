import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  APIKeyOptionsSchema,
  APIKeySchema,
  AgentSchema,
  CredentialOptionsSchema,
  CredentialSchema,
  EventSchema,
  GroupMappingSchema,
  GroupPostSchema,
  GroupPutSchema,
  OrgOptionsSchema,
  OrganizationSchema,
  ScanTemplateOptionsSchema,
  ScanTemplateSchema,
  SiteSchema,
  TaskSchema,
  UserInviteOptionsSchema,
  UserOptionsSchema,
  UserSchema,
} from '../components'

const t = initTRPC.create()

export const accountRouter = t.router({
  getAccountAgents: t.procedure
    .input(z.object({ search: z.string().exactOptional() }))
    .output(z.array(AgentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountCredentials: t.procedure
    .input(z.object({ search: z.string().exactOptional() }))
    .output(z.array(CredentialSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountCredentials: t.procedure
    .input(CredentialOptionsSchema)
    .output(CredentialSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountCredentialsCredentialId: t.procedure
    .input(z.object({ credential_id: z.uuid() }))
    .output(CredentialSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountCredentialsCredentialId: t.procedure
    .input(z.object({ credential_id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountEventsJson: t.procedure
    .input(z.object({ search: z.string().exactOptional(), fields: z.string().exactOptional() }))
    .output(z.array(EventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountEventsJsonl: t.procedure
    .input(z.object({ search: z.string().exactOptional(), fields: z.string().exactOptional() }))
    .output(z.array(EventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountGroups: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putAccountGroups: t.procedure.input(GroupPutSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAccountGroups: t.procedure.input(GroupPostSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAccountGroupsGroupId: t.procedure.input(z.object({ group_id: z.uuid() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteAccountGroupsGroupId: t.procedure.input(z.object({ group_id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAccountKeys: t.procedure.output(z.array(APIKeySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putAccountKeys: t.procedure
    .input(APIKeyOptionsSchema)
    .output(APIKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountKeysKeyId: t.procedure.input(z.object({ key_id: z.uuid() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteAccountKeysKeyId: t.procedure.input(z.object({ key_id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAccountKeysKeyIdRotate: t.procedure
    .input(z.object({ key_id: z.uuid() }))
    .output(APIKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountLicense: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAccountOrgs: t.procedure
    .input(z.object({ search: z.string().exactOptional() }))
    .output(z.array(OrganizationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountOrgs: t.procedure
    .input(OrgOptionsSchema)
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountOrgsOrgId: t.procedure.input(z.object({ org_id: z.uuid() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteAccountOrgsOrgId: t.procedure.input(z.object({ org_id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAccountOrgsOrgId: t.procedure
    .input(
      z.object({
        org_id: z.uuid(),
        description: z
          .string()
          .meta({ examples: ['Wobbly Widgets, Inc.'] })
          .exactOptional(),
        expiration_assets_offline: z
          .string()
          .meta({ examples: ['365'] })
          .exactOptional(),
        expiration_assets_stale: z
          .string()
          .meta({ examples: ['365'] })
          .exactOptional(),
        expiration_scans: z
          .string()
          .meta({ examples: ['365'] })
          .exactOptional(),
        export_token: z
          .string()
          .meta({ examples: ['ETXXXXXXXXXXXXXXXX'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['My Organization'] })
          .exactOptional(),
        parent_id: z
          .uuid()
          .meta({ examples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'] })
          .exactOptional(),
        project: z
          .string()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    )
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountOrgsOrgIdExportToken: t.procedure
    .input(z.object({ org_id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountOrgsOrgIdExportTokenRotate: t.procedure
    .input(z.object({ org_id: z.uuid() }))
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountSites: t.procedure
    .input(z.object({ search: z.string().exactOptional() }))
    .output(z.array(SiteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountSsoGroups: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putAccountSsoGroups: t.procedure.input(GroupMappingSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAccountSsoGroups: t.procedure.input(GroupMappingSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAccountSsoGroupsGroupMappingId: t.procedure
    .input(z.object({ group_mapping_id: z.uuid() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountSsoGroupsGroupMappingId: t.procedure
    .input(z.object({ group_mapping_id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountTasks: t.procedure
    .input(z.object({ search: z.string().exactOptional() }))
    .output(z.array(TaskSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountTasksTemplates: t.procedure
    .input(z.object({ search: z.string().exactOptional() }))
    .output(z.array(ScanTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountTasksTemplates: t.procedure
    .input(ScanTemplateSchema)
    .output(ScanTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountTasksTemplates: t.procedure
    .input(ScanTemplateOptionsSchema)
    .output(ScanTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountTasksTemplatesScanTemplateId: t.procedure
    .input(z.object({ scan_template_id: z.uuid() }))
    .output(ScanTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountTasksTemplatesScanTemplateId: t.procedure
    .input(z.object({ scan_template_id: z.uuid() }))
    .output(ScanTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountUsers: t.procedure.output(z.array(UserSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putAccountUsers: t.procedure
    .input(UserOptionsSchema)
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountUsersInvite: t.procedure
    .input(UserInviteOptionsSchema)
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountUsersUserId: t.procedure.input(z.object({ user_id: z.uuid() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteAccountUsersUserId: t.procedure.input(z.object({ user_id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAccountUsersUserId: t.procedure
    .input(
      z.object({
        user_id: z.uuid(),
        client_admin: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        email: z
          .string()
          .meta({ examples: ['jsmith@example.com'] })
          .exactOptional(),
        first_name: z
          .string()
          .meta({ examples: ['James'] })
          .exactOptional(),
        last_name: z
          .string()
          .meta({ examples: ['Smith'] })
          .exactOptional(),
        org_default_role: z
          .string()
          .meta({ examples: ['admin'] })
          .exactOptional(),
        org_roles: z.any().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountUsersUserIdResetLockout: t.procedure
    .input(z.object({ user_id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountUsersUserIdResetMFA: t.procedure
    .input(z.object({ user_id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountUsersUserIdResetPassword: t.procedure
    .input(z.object({ user_id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
