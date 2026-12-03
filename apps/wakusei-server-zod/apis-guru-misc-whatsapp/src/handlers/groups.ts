import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ GroupId: z.string() }))
  .output(GroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGroupsGroupId = os
  .route({
    method: 'PUT',
    path: '/groups/{GroupId}',
    tags: ['Groups'],
    summary: 'Update-Group-Info',
  })
  .input(z.object({ GroupId: z.string(), subject: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGroupsGroupIdAdmins = os
  .route({
    method: 'DELETE',
    path: '/groups/{GroupId}/admins',
    tags: ['Groups'],
    summary: 'Demote-Group-Admin',
  })
  .input(
    z.object({
      GroupId: z.string(),
      wa_ids: z
        .array(z.string())
        .meta({
          description: 'The WhatsApp IDs of the people to be added or removed as group admins',
        }),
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
    z.object({
      GroupId: z.string(),
      wa_ids: z
        .array(z.string())
        .meta({
          description: 'The WhatsApp IDs of the people to be added or removed as group admins',
        }),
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
  .input(z.object({ GroupId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupsGroupIdIcon = os
  .route({
    method: 'POST',
    path: '/groups/{GroupId}/icon',
    tags: ['Groups'],
    summary: 'Set-Group-Icon',
  })
  .input(z.object({ GroupId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGroupsGroupIdIcon = os
  .route({
    method: 'DELETE',
    path: '/groups/{GroupId}/icon',
    tags: ['Groups'],
    summary: 'Delete-Group-Icon',
  })
  .input(z.object({ GroupId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsGroupIdInvite = os
  .route({
    method: 'GET',
    path: '/groups/{GroupId}/invite',
    tags: ['Groups'],
    summary: 'Get-Group-Invite',
  })
  .input(z.object({ GroupId: z.string() }))
  .output(GroupInviteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGroupsGroupIdInvite = os
  .route({
    method: 'DELETE',
    path: '/groups/{GroupId}/invite',
    tags: ['Groups'],
    summary: 'Delete-Group-Invite',
  })
  .input(z.object({ GroupId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupsGroupIdLeave = os
  .route({
    method: 'POST',
    path: '/groups/{GroupId}/leave',
    tags: ['Groups'],
    summary: 'Leave-Group',
  })
  .input(z.object({ GroupId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGroupsGroupIdParticipants = os
  .route({
    method: 'DELETE',
    path: '/groups/{GroupId}/participants',
    tags: ['Groups'],
    summary: 'Remove-Group-Participant',
  })
  .input(z.object({ GroupId: z.string(), wa_ids: z.array(z.string()).meta({ description: '' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
