import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      offset: v.optional(v.string()),
      workspace: v.string(),
      archived: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.array(RbacRoleCompactSchema), next_page: NextPageSchema })))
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
    v.object({
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      data: v.optional(RbacRoleRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: RbacRoleResponseSchema })))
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
    v.object({
      role_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
    }),
  )
  .output(v.partial(v.object({ data: RbacRoleResponseSchema })))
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
    v.object({
      role_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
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
      ),
      data: v.optional(RbacRoleUpdateRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: RbacRoleResponseSchema })))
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
    v.object({
      role_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: EmptyResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
