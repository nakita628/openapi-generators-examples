import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BoardSchema,
  CardSchema,
  MemberSchema,
  OrganizationSchema,
  TrelloIDSchema,
} from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearch: t.procedure
    .input(
      v.object({
        query: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16834)),
        idBoards: v.optional(v.union([v.literal('mine'), TrelloIDSchema])),
        idOrganizations: v.optional(v.string()),
        idCards: v.optional(v.string()),
        modelTypes: v.optional(v.string(), 'all'),
        board_fields: v.optional(v.string(), 'name,idOrganization'),
        boards_limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(1000)), 10),
        board_organization: v.optional(v.boolean(), false),
        card_fields: v.optional(v.string(), 'all'),
        cards_limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(1000)), 10),
        cards_page: v.optional(v.pipe(v.number(), v.maxValue(100)), 0),
        card_board: v.optional(v.boolean(), false),
        card_list: v.optional(v.boolean(), false),
        card_members: v.optional(v.boolean(), false),
        card_stickers: v.optional(v.boolean(), false),
        card_attachments: v.optional(v.string(), 'false'),
        organization_fields: v.optional(v.string(), 'name,displayName'),
        organizations_limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        member_fields: v.optional(v.string(), 'avatarHash,fullName,initials,username,confirmed'),
        members_limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          10,
        ),
        partial: v.optional(v.boolean(), false),
      }),
    )
    .output(v.array(v.union([MemberSchema, CardSchema, BoardSchema, OrganizationSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchMembers: t.procedure
    .input(
      v.object({
        query: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16394)),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.maxValue(20),
          ),
          8,
        ),
        idBoard: v.optional(TrelloIDSchema),
        idOrganization: v.optional(TrelloIDSchema),
        onlyOrgMembers: v.optional(v.boolean(), false),
      }),
    )
    .output(v.array(MemberSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
