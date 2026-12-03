import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  EmptyResponseSchema,
  NextPageSchema,
  RbacRoleCompactSchema,
  RbacRoleRequestSchema,
  RbacRoleResponseSchema,
  RbacRoleUpdateRequestSchema,
} from '../components'

const t = initTRPC.create()

export const rolesRouter = t.router({
  getRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          offset: Schema.optionalKey(Schema.String),
          workspace: Schema.String,
          archived: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'base_role_type',
                'creation_time',
                'description',
                'is_standard_role',
                'modified_at',
                'name',
                'offset',
                'path',
                'permissions',
                'permissions.allowed_guest_invites',
                'permissions.assign_roles',
                'permissions.create_and_edit_ai_automations',
                'permissions.create_and_edit_ai_teammates',
                'permissions.create_app_authorization',
                'permissions.create_global_custom_fields',
                'permissions.create_goal',
                'permissions.create_pat_authorization',
                'permissions.create_portfolio',
                'permissions.create_project',
                'permissions.create_read_only_link',
                'permissions.create_team',
                'permissions.download_mobile_attachments',
                'permissions.export_project_data',
                'permissions.import_data',
                'permissions.manage_roles',
                'permissions.proactive_ai',
                'permissions.share_goal_with_domain',
                'permissions.share_portfolios_with_org',
                'permissions.share_teams_with_org',
                'permissions.standard_ai',
                'permissions.task_deletion_policy',
                'permissions.upload_attachments',
                'permissions.view_public_teams',
                'permissions.view_shared_with_org_portfolios',
                'permissions.view_shared_with_org_projects',
                'permissions.view_shared_with_org_tasks',
                'uri',
                'workspace',
                'workspace.name',
              ]),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(RbacRoleCompactSchema)),
          next_page: Schema.optionalKey(NextPageSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'base_role_type',
                'creation_time',
                'description',
                'is_standard_role',
                'modified_at',
                'name',
                'permissions',
                'permissions.allowed_guest_invites',
                'permissions.assign_roles',
                'permissions.create_and_edit_ai_automations',
                'permissions.create_and_edit_ai_teammates',
                'permissions.create_app_authorization',
                'permissions.create_global_custom_fields',
                'permissions.create_goal',
                'permissions.create_pat_authorization',
                'permissions.create_portfolio',
                'permissions.create_project',
                'permissions.create_read_only_link',
                'permissions.create_team',
                'permissions.download_mobile_attachments',
                'permissions.export_project_data',
                'permissions.import_data',
                'permissions.manage_roles',
                'permissions.proactive_ai',
                'permissions.share_goal_with_domain',
                'permissions.share_portfolios_with_org',
                'permissions.share_teams_with_org',
                'permissions.standard_ai',
                'permissions.task_deletion_policy',
                'permissions.upload_attachments',
                'permissions.view_public_teams',
                'permissions.view_shared_with_org_portfolios',
                'permissions.view_shared_with_org_projects',
                'permissions.view_shared_with_org_tasks',
                'workspace',
                'workspace.name',
              ]),
            ),
          ),
          data: Schema.optionalKey(RbacRoleRequestSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(RbacRoleResponseSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRolesRoleGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'base_role_type',
                'creation_time',
                'description',
                'is_standard_role',
                'modified_at',
                'name',
                'permissions',
                'permissions.allowed_guest_invites',
                'permissions.assign_roles',
                'permissions.create_and_edit_ai_automations',
                'permissions.create_and_edit_ai_teammates',
                'permissions.create_app_authorization',
                'permissions.create_global_custom_fields',
                'permissions.create_goal',
                'permissions.create_pat_authorization',
                'permissions.create_portfolio',
                'permissions.create_project',
                'permissions.create_read_only_link',
                'permissions.create_team',
                'permissions.download_mobile_attachments',
                'permissions.export_project_data',
                'permissions.import_data',
                'permissions.manage_roles',
                'permissions.proactive_ai',
                'permissions.share_goal_with_domain',
                'permissions.share_portfolios_with_org',
                'permissions.share_teams_with_org',
                'permissions.standard_ai',
                'permissions.task_deletion_policy',
                'permissions.upload_attachments',
                'permissions.view_public_teams',
                'permissions.view_shared_with_org_portfolios',
                'permissions.view_shared_with_org_projects',
                'permissions.view_shared_with_org_tasks',
                'workspace',
                'workspace.name',
              ]),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(RbacRoleResponseSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRolesRoleGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'base_role_type',
                'creation_time',
                'description',
                'is_standard_role',
                'modified_at',
                'name',
                'permissions',
                'permissions.allowed_guest_invites',
                'permissions.assign_roles',
                'permissions.create_and_edit_ai_automations',
                'permissions.create_and_edit_ai_teammates',
                'permissions.create_app_authorization',
                'permissions.create_global_custom_fields',
                'permissions.create_goal',
                'permissions.create_pat_authorization',
                'permissions.create_portfolio',
                'permissions.create_project',
                'permissions.create_read_only_link',
                'permissions.create_team',
                'permissions.download_mobile_attachments',
                'permissions.export_project_data',
                'permissions.import_data',
                'permissions.manage_roles',
                'permissions.proactive_ai',
                'permissions.share_goal_with_domain',
                'permissions.share_portfolios_with_org',
                'permissions.share_teams_with_org',
                'permissions.standard_ai',
                'permissions.task_deletion_policy',
                'permissions.upload_attachments',
                'permissions.view_public_teams',
                'permissions.view_shared_with_org_portfolios',
                'permissions.view_shared_with_org_projects',
                'permissions.view_shared_with_org_tasks',
                'workspace',
                'workspace.name',
              ]),
            ),
          ),
          data: Schema.optionalKey(RbacRoleUpdateRequestSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(RbacRoleResponseSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRolesRoleGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ role_gid: Schema.String, opt_pretty: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(EmptyResponseSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
