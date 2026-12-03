import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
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
      page_cursor: v.optional(v.string()),
      name: v.optional(v.string()),
      directory_id: v.optional(v.string()),
      entity_type: v.optional(v.string()),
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
    v.object({
      group_id: v.string(),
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
      page_cursor: v.optional(v.string()),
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
    v.object({
      group_id: v.string(),
      memberships: v.pipe(
        v.array(
          v.partial(
            v.object({
              actor_id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('Actor ID'),
              ),
            }),
          ),
        ),
        v.metadata({
          examples: [
            [
              { actor_id: '4ddfa557-7dfc-484f-894c-2024ec3fe9f7' },
              { actor_id: '89d22f71-939d-442d-b148-897b730adfb4' },
            ],
          ],
        }),
      ),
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
    v.object({
      group_id: v.string(),
      memberships: v.partial(
        v.object({
          add: v.pipe(
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('Actor ID'),
              ),
            ),
            v.description('Array of Actor IDs'),
            v.metadata({ examples: [['4ddfa557-7dfc-484f-894c-2024ec3fe9f7']] }),
          ),
          remove: v.pipe(
            v.array(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('Actor ID'),
              ),
            ),
            v.description('Array of Actor IDs'),
            v.metadata({ examples: [['89d22f71-939d-442d-b148-897b730adfb4']] }),
          ),
        }),
      ),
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      group: v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('Group Name'),
            v.metadata({ examples: ['Engineering'] }),
          ),
        }),
      ),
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      group: v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('Group Name'),
            v.metadata({ examples: ['Engineering'] }),
          ),
        }),
      ),
    }),
  )
  .output(GroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
