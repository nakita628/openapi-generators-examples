import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      user: v.pipe(
        v.object({
          id: v.pipe(
            v.string(),
            v.description('The ID of the user to add to the group.'),
            v.metadata({ examples: ['1434325'] }),
          ),
        }),
        v.description('The user to add to the group.'),
      ),
      group: v.pipe(
        v.object({
          id: v.pipe(
            v.string(),
            v.description('The ID of the group to add the user to.'),
            v.metadata({ examples: ['4545523'] }),
          ),
        }),
        v.description('The group to add the user to.'),
      ),
      role: v.optional(
        v.pipe(
          v.picklist(['member', 'admin']),
          v.description('The role of the user in the group.'),
          v.metadata({ examples: ['member'] }),
        ),
      ),
      configurable_permissions: v.optional(
        v.pipe(
          v.nullable(
            v.record(
              v.string(),
              v.pipe(
                v.boolean(),
                v.description('A key value pair of custom permissions.'),
                v.metadata({ examples: [true] }),
              ),
            ),
          ),
          v.description(
            'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of `null` for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
          ),
          v.metadata({ examples: [{ can_run_reports: true }] }),
        ),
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
    v.object({
      group_membership_id: v.string(),
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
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
    v.object({
      group_membership_id: v.string(),
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      role: v.optional(
        v.pipe(
          v.picklist(['member', 'admin']),
          v.description('The role of the user in the group.'),
          v.metadata({ examples: ['member'] }),
        ),
      ),
      configurable_permissions: v.optional(
        v.pipe(
          v.nullable(
            v.record(
              v.string(),
              v.pipe(
                v.boolean(),
                v.description('A key value pair of custom permissions.'),
                v.metadata({ examples: [true] }),
              ),
            ),
          ),
          v.description(
            'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of `null` for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
          ),
          v.metadata({ examples: [{ can_run_reports: true }] }),
        ),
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
  .input(v.object({ group_membership_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
