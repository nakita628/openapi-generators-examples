import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GroupCreateRequestSchema,
  GroupListResponseSchema,
  GroupResponseSchema,
  MembershipListResponseSchema,
  MembershipResponseSchema,
} from '../components'

const t = initTRPC.create()

export const groupsRouter = t.router({
  getGroups: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          page_cursor: v.string(),
          name: v.string(),
          directory_id: v.string(),
          entity_type: v.string(),
        }),
      ),
    )
    .output(GroupListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroups: t.procedure
    .input(GroupCreateRequestSchema)
    .output(GroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsGroupIdMemberships: t.procedure
    .input(
      v.object({
        group_id: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        page_cursor: v.optional(v.string()),
      }),
    )
    .output(MembershipListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsGroupIdMemberships: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGroupsGroupIdMemberships: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(GroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGroupsId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(GroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGroupsId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
