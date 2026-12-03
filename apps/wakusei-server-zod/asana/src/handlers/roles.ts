import { os } from '@orpc/server'
import * as z from 'zod'
import {
  EmptyResponseSchema,
  NextPageSchema,
  RbacRoleCompactSchema,
  RbacRoleRequestSchema,
  RbacRoleResponseSchema,
  RbacRoleUpdateRequestSchema,
} from '../components'

export const getRoles = os
  .route({
    method: 'GET',
    path: '/roles',
    tags: ['Roles'],
    summary: 'Get multiple roles',
    description:
      '<b>Required scope: </b><code>roles:read</code>\n\nReturns all RBAC roles for a workspace.',
    successDescription: 'Successfully retrieved roles.',
  })
  .input(
    z.object({
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      offset: z.string().exactOptional(),
      workspace: z.string(),
      archived: z.stringbool().exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(RbacRoleCompactSchema).exactOptional(),
      next_page: NextPageSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoles = os
  .route({
    method: 'POST',
    path: '/roles',
    tags: ['Roles'],
    summary: 'Create a role',
    description:
      '<b>Required scope: </b><code>roles:write</code>\n\nCreates a new RBAC role in the workspace.',
    successStatus: 201,
    successDescription: 'Successfully created a new role.',
  })
  .input(
    z.object({
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
        )
        .exactOptional(),
      data: RbacRoleRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: RbacRoleResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRolesRoleGid = os
  .route({
    method: 'GET',
    path: '/roles/{role_gid}',
    tags: ['Roles'],
    summary: 'Get a role',
    description:
      '<b>Required scope: </b><code>roles:read</code>\n\nReturns the complete role record for a single role.',
    successDescription: 'Successfully retrieved the requested role.',
  })
  .input(
    z.object({
      role_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: RbacRoleResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRolesRoleGid = os
  .route({
    method: 'PUT',
    path: '/roles/{role_gid}',
    tags: ['Roles'],
    summary: 'Update a role',
    description:
      '<b>Required scope: </b><code>roles:write</code>\n\nUpdates a role in a workspace.',
    successDescription: 'Successfully updated the role.',
  })
  .input(
    z.object({
      role_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
        )
        .exactOptional(),
      data: RbacRoleUpdateRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: RbacRoleResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRolesRoleGid = os
  .route({
    method: 'DELETE',
    path: '/roles/{role_gid}',
    tags: ['Roles'],
    summary: 'Delete a role',
    description:
      '<b>Required scope: </b><code>roles:delete</code>\n\nDeletes a role from a workspace.',
    successDescription: 'Successfully deleted the specified role.',
  })
  .input(
    z.object({
      role_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
    }),
  )
  .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
