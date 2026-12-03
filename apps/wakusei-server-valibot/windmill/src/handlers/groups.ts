import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ExportedInstanceGroupSchema,
  InstanceGroupSchema,
  InstanceGroupWithWorkspacesSchema,
} from '../components'

export const getGroupsList = os
  .route({
    method: 'GET',
    path: '/groups/list',
    tags: ['group'],
    summary: 'list instance groups',
    successDescription: 'instance group list',
  })
  .output(v.array(InstanceGroupSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsListWithWorkspaces = os
  .route({
    method: 'GET',
    path: '/groups/list_with_workspaces',
    tags: ['group'],
    summary: 'list instance groups with workspace information',
    successDescription: 'instance group list with workspaces',
  })
  .output(v.array(InstanceGroupWithWorkspacesSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsGetName = os
  .route({
    method: 'GET',
    path: '/groups/get/{name}',
    tags: ['group'],
    summary: 'get instance group',
    successDescription: 'instance group',
  })
  .input(v.object({ name: v.string() }))
  .output(InstanceGroupWithWorkspacesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupsCreate = os
  .route({
    method: 'POST',
    path: '/groups/create',
    tags: ['group'],
    summary: 'create instance group',
    successDescription: 'instance group created',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupsUpdateName = os
  .route({
    method: 'POST',
    path: '/groups/update/{name}',
    tags: ['group'],
    summary: 'update instance group',
    successDescription: 'instance group updated',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGroupsDeleteName = os
  .route({
    method: 'DELETE',
    path: '/groups/delete/{name}',
    tags: ['group'],
    summary: 'delete instance group',
    successDescription: 'instance group deleted',
  })
  .input(v.object({ name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupsAdduserName = os
  .route({
    method: 'POST',
    path: '/groups/adduser/{name}',
    tags: ['group'],
    summary: 'add user to instance group',
    successDescription: 'user added to instance group',
  })
  .input(v.object({ name: v.string(), email: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupsRemoveuserName = os
  .route({
    method: 'POST',
    path: '/groups/removeuser/{name}',
    tags: ['group'],
    summary: 'remove user from instance group',
    successDescription: 'user removed from instance group',
  })
  .input(v.object({ name: v.string(), email: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsExport = os
  .route({
    method: 'GET',
    path: '/groups/export',
    tags: ['group'],
    summary: 'export instance groups',
    successDescription: 'exported instance groups',
  })
  .output(v.array(ExportedInstanceGroupSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupsOverwrite = os
  .route({
    method: 'POST',
    path: '/groups/overwrite',
    tags: ['group'],
    summary: 'overwrite instance groups',
    successDescription: 'success message',
  })
  .input(v.array(ExportedInstanceGroupSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
