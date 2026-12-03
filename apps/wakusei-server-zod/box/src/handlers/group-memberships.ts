import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      user: z
        .object({
          id: z
            .string()
            .meta({
              description: 'The ID of the user to add to the group.',
              examples: ['1434325'],
            }),
        })
        .meta({ description: 'The user to add to the group.' }),
      group: z
        .object({
          id: z
            .string()
            .meta({
              description: 'The ID of the group to add the user to.',
              examples: ['4545523'],
            }),
        })
        .meta({ description: 'The group to add the user to.' }),
      role: z
        .enum(['member', 'admin'])
        .meta({ description: 'The role of the user in the group.', examples: ['member'] })
        .exactOptional(),
      configurable_permissions: z
        .record(
          z.string(),
          z
            .boolean()
            .meta({ description: 'A key value pair of custom permissions.', examples: [true] }),
        )
        .nullable()
        .meta({
          description:
            'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of `null` for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
          examples: [{ can_run_reports: true }],
        })
        .exactOptional(),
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
    z.object({
      group_membership_id: z.string(),
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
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
    z.object({
      group_membership_id: z.string(),
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      role: z
        .enum(['member', 'admin'])
        .meta({ description: 'The role of the user in the group.', examples: ['member'] })
        .exactOptional(),
      configurable_permissions: z
        .record(
          z.string(),
          z
            .boolean()
            .meta({ description: 'A key value pair of custom permissions.', examples: [true] }),
        )
        .nullable()
        .meta({
          description:
            'Custom configuration for the permissions an admin\nif a group will receive. This option has no effect\non members with a role of `member`.\n\nSetting these permissions overwrites the default\naccess levels of an admin.\n\nSpecifying a value of `null` for this object will disable\nall configurable permissions. Specifying permissions will set\nthem accordingly, omitted permissions will be enabled by default.',
          examples: [{ can_run_reports: true }],
        })
        .exactOptional(),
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
  .input(z.object({ group_membership_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
