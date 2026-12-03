import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CollaborationsOffsetPaginatedSchema,
  GroupFullSchema,
  GroupMembershipsSchema,
  GroupsSchema,
  SessionTerminationMessageSchema,
} from '../components'

export const getGroups = os
  .route({
    method: 'GET',
    path: '/groups',
    tags: ['Groups'],
    summary: 'List groups for enterprise',
    description:
      "Retrieves all of the groups for a given enterprise. The user\nmust have admin permissions to inspect enterprise's groups.",
    successDescription:
      "Returns a collection of group objects. The collection is empty\nif the enterprise has no groups or if the user doesn't have admin\npermissions, even if the user is a member of groups. To list a\nuser's groups, use\n[List user's groups](https://developer.box.com/reference/get-users-id-memberships).",
  })
  .input(
    type({
      'filter_term?': type('string'),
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
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(GroupsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroups = os
  .route({
    method: 'POST',
    path: '/groups',
    tags: ['Groups'],
    summary: 'Create group',
    description:
      'Creates a new group of users in an enterprise. Only users with admin\npermissions can create new groups.',
    successStatus: 201,
    successDescription: 'Returns the new group object.',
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
      name: type('string').describe(
        'The name of the new group to be created. This name must be unique\nwithin the enterprise.',
      ),
      'provenance?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'Keeps track of which external source this group is\ncoming, for example `Active Directory`, or `Okta`.\n\nSetting this will also prevent Box admins from editing\nthe group name and its members directly via the Box\nweb application.\n\nThis is desirable for one-way syncing of groups.',
        ),
      'external_sync_identifier?': type('string').describe(
        'An arbitrary identifier that can be used by\nexternal group sync tools to link this Box Group to\nan external group.\n\nExample values of this field\ncould be an **Active Directory Object ID** or a **Google\nGroup ID**.\n\nWe recommend you use of this field in\norder to avoid issues when group names are updated in\neither Box or external systems.',
      ),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('A human readable description of the group.'),
      'invitability_level?': type(
        "'admins_only' | 'admins_and_members' | 'all_managed_users'",
      ).describe(
        "Specifies who can invite the group to collaborate\non folders.\n\nWhen set to `admins_only` the enterprise admin, co-admins,\nand the group's admin can invite the group.\n\nWhen set to `admins_and_members` all the admins listed\nabove and group members can invite the group.\n\nWhen set to `all_managed_users` all managed users in the\nenterprise can invite the group.",
      ),
      'member_viewability_level?': type(
        "'admins_only' | 'admins_and_members' | 'all_managed_users'",
      ).describe(
        "Specifies who can see the members of the group.\n\n* `admins_only` - the enterprise admin, co-admins, group's\n  group admin.\n* `admins_and_members` - all admins and group members.\n* `all_managed_users` - all managed users in the\n  enterprise.",
      ),
    }),
  )
  .output(GroupFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupsTerminateSessions = os
  .route({
    method: 'POST',
    path: '/groups/terminate_sessions',
    tags: ['Session termination'],
    summary: 'Create jobs to terminate user group session',
    description:
      "Validates the roles and permissions of the group,\nand creates asynchronous jobs\nto terminate the group's sessions.\nReturns the status for the POST request.",
    successStatus: 202,
    successDescription: 'Returns a message about the request status.',
  })
  .input(type({ group_ids: type('string[]').describe('A list of group IDs.') }))
  .output(SessionTerminationMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsGroupId = os
  .route({
    method: 'GET',
    path: '/groups/{group_id}',
    tags: ['Groups'],
    summary: 'Get group',
    description:
      'Retrieves information about a group. Only members of this\ngroup or users with admin-level permissions will be able to\nuse this API.',
    successDescription: 'Returns the group object.',
  })
  .input(
    type({
      group_id: type('string'),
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
  .output(GroupFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGroupsGroupId = os
  .route({
    method: 'PUT',
    path: '/groups/{group_id}',
    tags: ['Groups'],
    summary: 'Update group',
    description:
      'Updates a specific group. Only admins of this\ngroup or users with admin-level permissions will be able to\nuse this API.',
    successDescription: 'Returns the updated group object.',
  })
  .input(
    type({
      group_id: type('string'),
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
      'name?': type('string').describe(
        'The name of the new group to be created. Must be unique within the\nenterprise.',
      ),
      'provenance?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'Keeps track of which external source this group is\ncoming, for example `Active Directory`, or `Okta`.\n\nSetting this will also prevent Box admins from editing\nthe group name and its members directly via the Box\nweb application.\n\nThis is desirable for one-way syncing of groups.',
        ),
      'external_sync_identifier?': type('string').describe(
        'An arbitrary identifier that can be used by\nexternal group sync tools to link this Box Group to\nan external group.\n\nExample values of this field\ncould be an **Active Directory Object ID** or a **Google\nGroup ID**.\n\nWe recommend you use of this field in\norder to avoid issues when group names are updated in\neither Box or external systems.',
      ),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('A human readable description of the group.'),
      'invitability_level?': type(
        "'admins_only' | 'admins_and_members' | 'all_managed_users'",
      ).describe(
        "Specifies who can invite the group to collaborate\non folders.\n\nWhen set to `admins_only` the enterprise admin, co-admins,\nand the group's admin can invite the group.\n\nWhen set to `admins_and_members` all the admins listed\nabove and group members can invite the group.\n\nWhen set to `all_managed_users` all managed users in the\nenterprise can invite the group.",
      ),
      'member_viewability_level?': type(
        "'admins_only' | 'admins_and_members' | 'all_managed_users'",
      ).describe(
        "Specifies who can see the members of the group.\n\n* `admins_only` - the enterprise admin, co-admins, group's\n  group admin.\n* `admins_and_members` - all admins and group members.\n* `all_managed_users` - all managed users in the\n  enterprise.",
      ),
    }),
  )
  .output(GroupFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGroupsGroupId = os
  .route({
    method: 'DELETE',
    path: '/groups/{group_id}',
    tags: ['Groups'],
    summary: 'Remove group',
    description:
      'Permanently deletes a group. Only users with\nadmin-level permissions will be able to use this API.',
    successStatus: 204,
    successDescription: 'A blank response is returned if the group was\nsuccessfully deleted.',
  })
  .input(type({ group_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsGroupIdMemberships = os
  .route({
    method: 'GET',
    path: '/groups/{group_id}/memberships',
    tags: ['Group memberships'],
    summary: 'List members of group',
    description:
      'Retrieves all the members for a group. Only members of this\ngroup or users with admin-level permissions will be able to\nuse this API.',
    successDescription:
      'Returns a collection of membership objects. If there are no\nmemberships, an empty collection will be returned.',
  })
  .input(
    type({
      group_id: type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(GroupMembershipsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsGroupIdCollaborations = os
  .route({
    method: 'GET',
    path: '/groups/{group_id}/collaborations',
    tags: ['Collaborations (List)'],
    summary: 'List group collaborations',
    description:
      "Retrieves all the collaborations for a group. The user\nmust have admin permissions to inspect enterprise's groups.\n\nEach collaboration object has details on which files or\nfolders the group has access to and with what role.",
    successDescription:
      'Returns a collection of collaboration objects. If there are no\ncollaborations, an empty collection will be returned.',
  })
  .input(
    type({
      group_id: type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(CollaborationsOffsetPaginatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
