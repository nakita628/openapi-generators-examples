import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateGroupRequestBodySchema,
  GroupInviteResponseSchema,
  GroupResponseSchema,
  GroupsResponseSchema,
} from '../components'

export const getGroups = os
  .route({ method: 'GET', path: '/groups', tags: ['Groups'], summary: 'Get-All-Groups' })
  .output(GroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroups = os
  .route({ method: 'POST', path: '/groups', tags: ['Groups'], summary: 'Create-Group' })
  .input(CreateGroupRequestBodySchema)
  .output(GroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsGroupId = os
  .route({ method: 'GET', path: '/groups/{GroupId}', tags: ['Groups'], summary: 'Get-Group-Info' })
  .input(v.object({ GroupId: v.string() }))
  .output(GroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGroupsGroupId = os
  .route({
    method: 'PUT',
    path: '/groups/{GroupId}',
    tags: ['Groups'],
    summary: 'Update-Group-Info',
  })
  .input(v.object({ GroupId: v.string(), subject: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGroupsGroupIdAdmins = os
  .route({
    method: 'DELETE',
    path: '/groups/{GroupId}/admins',
    tags: ['Groups'],
    summary: 'Demote-Group-Admin',
  })
  .input(
    v.object({
      GroupId: v.string(),
      wa_ids: v.pipe(
        v.array(v.string()),
        v.description('The WhatsApp IDs of the people to be added or removed as group admins'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchGroupsGroupIdAdmins = os
  .route({
    method: 'PATCH',
    path: '/groups/{GroupId}/admins',
    tags: ['Groups'],
    summary: 'Promote-To-Group-Admin',
  })
  .input(
    v.object({
      GroupId: v.string(),
      wa_ids: v.pipe(
        v.array(v.string()),
        v.description('The WhatsApp IDs of the people to be added or removed as group admins'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsGroupIdIcon = os
  .route({
    method: 'GET',
    path: '/groups/{GroupId}/icon',
    tags: ['Groups'],
    summary: 'Get-Group-Icon-Binary',
  })
  .input(v.object({ GroupId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupsGroupIdIcon = os
  .route({
    method: 'POST',
    path: '/groups/{GroupId}/icon',
    tags: ['Groups'],
    summary: 'Set-Group-Icon',
  })
  .input(v.object({ GroupId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGroupsGroupIdIcon = os
  .route({
    method: 'DELETE',
    path: '/groups/{GroupId}/icon',
    tags: ['Groups'],
    summary: 'Delete-Group-Icon',
  })
  .input(v.object({ GroupId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsGroupIdInvite = os
  .route({
    method: 'GET',
    path: '/groups/{GroupId}/invite',
    tags: ['Groups'],
    summary: 'Get-Group-Invite',
  })
  .input(v.object({ GroupId: v.string() }))
  .output(GroupInviteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGroupsGroupIdInvite = os
  .route({
    method: 'DELETE',
    path: '/groups/{GroupId}/invite',
    tags: ['Groups'],
    summary: 'Delete-Group-Invite',
  })
  .input(v.object({ GroupId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupsGroupIdLeave = os
  .route({
    method: 'POST',
    path: '/groups/{GroupId}/leave',
    tags: ['Groups'],
    summary: 'Leave-Group',
  })
  .input(v.object({ GroupId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGroupsGroupIdParticipants = os
  .route({
    method: 'DELETE',
    path: '/groups/{GroupId}/participants',
    tags: ['Groups'],
    summary: 'Remove-Group-Participant',
  })
  .input(v.object({ GroupId: v.string(), wa_ids: v.pipe(v.array(v.string()), v.description('')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
