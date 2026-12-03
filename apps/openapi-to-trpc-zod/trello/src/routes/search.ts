import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        query: z.string().min(1).max(16834),
        idBoards: z.xor([z.literal('mine'), TrelloIDSchema]).exactOptional(),
        idOrganizations: z.string().exactOptional(),
        idCards: z.string().exactOptional(),
        modelTypes: z.string().default('all').exactOptional(),
        board_fields: z.string().default('name,idOrganization').exactOptional(),
        boards_limit: z.int().max(1000).default(10).exactOptional(),
        board_organization: z.boolean().default(false).exactOptional(),
        card_fields: z.string().default('all').exactOptional(),
        cards_limit: z.int().max(1000).default(10).exactOptional(),
        cards_page: z.number().max(100).default(0).exactOptional(),
        card_board: z.boolean().default(false).exactOptional(),
        card_list: z.boolean().default(false).exactOptional(),
        card_members: z.boolean().default(false).exactOptional(),
        card_stickers: z.boolean().default(false).exactOptional(),
        card_attachments: z.string().default('false').exactOptional(),
        organization_fields: z.string().default('name,displayName').exactOptional(),
        organizations_limit: z.int32().default(10).exactOptional(),
        member_fields: z
          .string()
          .default('avatarHash,fullName,initials,username,confirmed')
          .exactOptional(),
        members_limit: z.int32().default(10).exactOptional(),
        partial: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.array(z.xor([MemberSchema, CardSchema, BoardSchema, OrganizationSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchMembers: t.procedure
    .input(
      z.object({
        query: z.string().min(1).max(16394),
        limit: z.int32().max(20).default(8).exactOptional(),
        idBoard: TrelloIDSchema.exactOptional(),
        idOrganization: TrelloIDSchema.exactOptional(),
        onlyOrgMembers: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.array(MemberSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
