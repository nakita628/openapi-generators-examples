import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        opt_pretty: v.optional(v.boolean()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        offset: v.optional(v.string()),
        workspace: v.string(),
        archived: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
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
    )
    .output(
      v.partial(v.object({ data: v.array(RbacRoleCompactSchema), next_page: NextPageSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoles: t.procedure
    .input(
      v.partial(
        v.object({
          opt_pretty: v.boolean(),
          opt_fields: v.array(
            v.picklist([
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
          data: RbacRoleRequestSchema,
        }),
      ),
    )
    .output(v.partial(v.object({ data: RbacRoleResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRolesRoleGid: t.procedure
    .input(
      v.object({
        role_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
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
    )
    .output(v.partial(v.object({ data: RbacRoleResponseSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRolesRoleGid: t.procedure
    .input(
      v.object({
        role_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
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
        data: v.optional(RbacRoleUpdateRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: RbacRoleResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRolesRoleGid: t.procedure
    .input(v.object({ role_gid: v.string(), opt_pretty: v.optional(v.boolean()) }))
    .output(v.partial(v.object({ data: EmptyResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
