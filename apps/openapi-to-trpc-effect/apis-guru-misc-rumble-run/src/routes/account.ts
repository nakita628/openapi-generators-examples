import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(AgentSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountCredentials: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(CredentialSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountCredentials: t.procedure
    .input(Schema.toStandardSchemaV1(CredentialOptionsSchema))
    .output(Schema.toStandardSchemaV1(CredentialSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountCredentialsCredentialId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ credential_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CredentialSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountCredentialsCredentialId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ credential_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountEventsJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EventSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountEventsJsonl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EventSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountGroups: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putAccountGroups: t.procedure.input(Schema.toStandardSchemaV1(GroupPutSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAccountGroups: t.procedure.input(Schema.toStandardSchemaV1(GroupPostSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAccountGroupsGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ group_id: Schema.String.check(Schema.isUUID()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountGroupsGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ group_id: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountKeys: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(APIKeySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountKeys: t.procedure
    .input(Schema.toStandardSchemaV1(APIKeyOptionsSchema))
    .output(Schema.toStandardSchemaV1(APIKeySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountKeysKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ key_id: Schema.String.check(Schema.isUUID()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountKeysKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ key_id: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountKeysKeyIdRotate: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ key_id: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(APIKeySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountLicense: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAccountOrgs: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(OrganizationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountOrgs: t.procedure
    .input(Schema.toStandardSchemaV1(OrgOptionsSchema))
    .output(Schema.toStandardSchemaV1(OrganizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountOrgsOrgId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ org_id: Schema.String.check(Schema.isUUID()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountOrgsOrgId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ org_id: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountOrgsOrgId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isUUID()),
          description: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Wobbly Widgets, Inc.'] }),
          ),
          expiration_assets_offline: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['365'] }),
          ),
          expiration_assets_stale: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['365'] }),
          ),
          expiration_scans: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['365'] }),
          ),
          export_token: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['ETXXXXXXXXXXXXXXXX'] }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['My Organization'] }),
          ),
          parent_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['e77602e0-3fb8-4734-aef9-fbc6fdcb0fa8'],
            }),
          ),
          project: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [false] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountOrgsOrgIdExportToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ org_id: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountOrgsOrgIdExportTokenRotate: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ org_id: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(OrganizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountSites: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(SiteSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountSsoGroups: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putAccountSsoGroups: t.procedure
    .input(Schema.toStandardSchemaV1(GroupMappingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountSsoGroups: t.procedure
    .input(Schema.toStandardSchemaV1(GroupMappingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountSsoGroupsGroupMappingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ group_mapping_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountSsoGroupsGroupMappingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ group_mapping_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountTasks: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(TaskSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountTasksTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ search: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ScanTemplateSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountTasksTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(ScanTemplateSchema))
    .output(Schema.toStandardSchemaV1(ScanTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountTasksTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(ScanTemplateOptionsSchema))
    .output(Schema.toStandardSchemaV1(ScanTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountTasksTemplatesScanTemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ scan_template_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScanTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountTasksTemplatesScanTemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ scan_template_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScanTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountUsers: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountUsers: t.procedure
    .input(Schema.toStandardSchemaV1(UserOptionsSchema))
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountUsersInvite: t.procedure
    .input(Schema.toStandardSchemaV1(UserInviteOptionsSchema))
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String.check(Schema.isUUID()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.check(Schema.isUUID()),
          client_admin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          email: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['jsmith@example.com'] }),
          ),
          first_name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['James'] })),
          last_name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Smith'] })),
          org_default_role: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['admin'] }),
          ),
          org_roles: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountUsersUserIdResetLockout: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountUsersUserIdResetMFA: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountUsersUserIdResetPassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
