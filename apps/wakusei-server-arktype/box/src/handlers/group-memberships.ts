import { os } from '@orpc/server'
import { type } from 'arktype'
import { GroupMembershipSchema } from '../components'

export const postGroupMemberships = os
  .route({
    method: 'POST',
    path: '/group_memberships',
    tags: ['Group memberships'],
    summary: 'Add user to group',
    description:
      'Creates a group membership. Only users with\nadmin-level permissions will be able to use this API.',
    successStatus: 201,
    successDescription: 'Returns a new group membership object.',
  })
  .input(
    type({
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      user: type({
        id: type('string').describe('The ID of the user to add to the group.'),
      }).describe('The user to add to the group.'),
      group: type({
        id: type('string').describe('The ID of the group to add the user to.'),
      }).describe('The group to add the user to.'),
      'role?': type("'member' | 'admin'").describe('The role of the user in the group.'),
      'configurable_permissions?': type(
        type({ '[string]': type('boolean').describe('A key value pair of custom permissions.') }),
      )
        .or('null')
        .describe(
          'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of `null` for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
        ),
    }),
  )
  .output(GroupMembershipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupMembershipsGroupMembershipId = os
  .route({
    method: 'GET',
    path: '/group_memberships/{group_membership_id}',
    tags: ['Group memberships'],
    summary: 'Get group membership',
    description:
      'Retrieves a specific group membership. Only admins of this\ngroup or users with admin-level permissions will be able to\nuse this API.',
    successDescription: 'Returns the group membership object.',
  })
  .input(
    type({
      group_membership_id: type('string'),
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(GroupMembershipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGroupMembershipsGroupMembershipId = os
  .route({
    method: 'PUT',
    path: '/group_memberships/{group_membership_id}',
    tags: ['Group memberships'],
    summary: 'Update group membership',
    description:
      "Updates a user's group membership. Only admins of this\ngroup or users with admin-level permissions will be able to\nuse this API.",
    successDescription: 'Returns a new group membership object.',
  })
  .input(
    type({
      group_membership_id: type('string'),
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'role?': type("'member' | 'admin'").describe('The role of the user in the group.'),
      'configurable_permissions?': type(
        type({ '[string]': type('boolean').describe('A key value pair of custom permissions.') }),
      )
        .or('null')
        .describe(
          'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of `null` for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
        ),
    }),
  )
  .output(GroupMembershipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGroupMembershipsGroupMembershipId = os
  .route({
    method: 'DELETE',
    path: '/group_memberships/{group_membership_id}',
    tags: ['Group memberships'],
    summary: 'Remove user from group',
    description:
      'Deletes a specific group membership. Only admins of this\ngroup or users with admin-level permissions will be able to\nuse this API.',
    successStatus: 204,
    successDescription: 'A blank response is returned if the membership was\nsuccessfully deleted.',
  })
  .input(type({ group_membership_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
