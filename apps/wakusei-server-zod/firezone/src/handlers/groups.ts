import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GroupCreateRequestSchema,
  GroupListResponseSchema,
  GroupResponseSchema,
  MembershipListResponseSchema,
  MembershipResponseSchema,
} from '../components'

export const getGroups = os
  .route({
    method: 'GET',
    path: '/groups',
    tags: ['Groups'],
    summary: 'List Groups',
    successDescription: 'Group Response',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      page_cursor: z.string().exactOptional(),
      name: z.string().exactOptional(),
      directory_id: z.string().exactOptional(),
      entity_type: z.string().exactOptional(),
    }),
  )
  .output(GroupListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroups = os
  .route({
    method: 'POST',
    path: '/groups',
    tags: ['Groups'],
    summary: 'Create Group',
    successStatus: 201,
    successDescription: 'Group Response',
  })
  .input(GroupCreateRequestSchema)
  .output(GroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsGroupIdMemberships = os
  .route({
    method: 'GET',
    path: '/groups/{group_id}/memberships',
    tags: ['Memberships'],
    summary: 'List Memberships',
    description:
      'Lists the Actors in a Group.\n\nThe built-in Everyone Group has no explicit memberships. For it, this lists every user and admin Actor in the account, which is who the Group grants access to. Service accounts and API clients are never members of the Everyone Group.\n',
    successDescription: 'Membership Response',
  })
  .input(
    z.object({
      group_id: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      page_cursor: z.string().exactOptional(),
    }),
  )
  .output(MembershipListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGroupsGroupIdMemberships = os
  .route({
    method: 'PUT',
    path: '/groups/{group_id}/memberships',
    tags: ['Memberships'],
    summary: 'Update Memberships',
    description:
      "Replaces the Group's entire membership list with the given Actors.\n\nAny Actor not named in the request is removed from the Group. To add or\nremove individual Actors without disturbing the rest, use `PATCH`.\n\nMembers that are not changing keep their membership rows, so a replace that\nleaves the list untouched is a no-op rather than a full rewrite.\n\nRepeating an Actor in the request body is not an error; the list is\ndeduplicated. `actor_ids` in the response is sorted, not returned in\nrequest order.\n",
    successDescription: 'Membership Response',
  })
  .input(
    z.object({
      group_id: z.string(),
      memberships: z
        .array(z.object({ actor_id: z.uuid().meta({ description: 'Actor ID' }).exactOptional() }))
        .meta({
          examples: [
            [
              { actor_id: '4ddfa557-7dfc-484f-894c-2024ec3fe9f7' },
              { actor_id: '89d22f71-939d-442d-b148-897b730adfb4' },
            ],
          ],
        }),
    }),
  )
  .output(MembershipResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchGroupsGroupIdMemberships = os
  .route({
    method: 'PATCH',
    path: '/groups/{group_id}/memberships',
    tags: ['Memberships'],
    summary: 'Update an Membership',
    description:
      "Adds and/or removes individual Actors, leaving every other member of the\nGroup untouched.\n\nBoth operations are idempotent: adding an Actor already in the Group and\nremoving one that isn't are both no-ops. `remove` is applied before `add`,\nso an Actor named in both ends up in the Group. Retrying a request that may\nalready have been applied is therefore safe.\n\nRepeating an Actor within `add` or `remove` is not an error; both lists are\ndeduplicated. `actor_ids` in the response is sorted.\n",
    successDescription: 'Membership Response',
  })
  .input(
    z.object({
      group_id: z.string(),
      memberships: z.object({
        add: z
          .array(z.uuid().meta({ description: 'Actor ID' }))
          .meta({
            description: 'Array of Actor IDs',
            examples: [['4ddfa557-7dfc-484f-894c-2024ec3fe9f7']],
          })
          .exactOptional(),
        remove: z
          .array(z.uuid().meta({ description: 'Actor ID' }))
          .meta({
            description: 'Array of Actor IDs',
            examples: [['89d22f71-939d-442d-b148-897b730adfb4']],
          })
          .exactOptional(),
      }),
    }),
  )
  .output(MembershipResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsId = os
  .route({
    method: 'GET',
    path: '/groups/{id}',
    tags: ['Groups'],
    summary: 'Show Group',
    successDescription: 'Group Response',
  })
  .input(z.object({ id: z.string() }))
  .output(GroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGroupsId = os
  .route({
    method: 'PUT',
    path: '/groups/{id}',
    tags: ['Groups'],
    summary: 'Update a Group',
    successDescription: 'Group Response',
  })
  .input(
    z.object({
      id: z.string(),
      group: z.object({
        name: z
          .string()
          .meta({ description: 'Group Name', examples: ['Engineering'] })
          .exactOptional(),
      }),
    }),
  )
  .output(GroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGroupsId = os
  .route({
    method: 'DELETE',
    path: '/groups/{id}',
    tags: ['Groups'],
    summary: 'Delete a Group',
    description:
      'Deletes a Group and its memberships.\n\nPolicies that grant the Group are kept, but their `group_id` becomes null and they grant no access. A Policy for a synced Group is linked again automatically if the Group reappears on a later directory sync. The built-in Everyone Group cannot be deleted.\n',
    successDescription: 'Group Response',
  })
  .input(z.object({ id: z.string() }))
  .output(GroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchGroupsId = os
  .route({
    method: 'PATCH',
    path: '/groups/{id}',
    tags: ['Groups'],
    summary: 'Update a Group',
    successDescription: 'Group Response',
  })
  .input(
    z.object({
      id: z.string(),
      group: z.object({
        name: z
          .string()
          .meta({ description: 'Group Name', examples: ['Engineering'] })
          .exactOptional(),
      }),
    }),
  )
  .output(GroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
