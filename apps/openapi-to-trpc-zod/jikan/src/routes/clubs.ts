import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ClubMemberSchema,
  ClubRelationsSchema,
  ClubSchema,
  ClubSearchQueryCategorySchema,
  ClubSearchQueryOrderbySchema,
  ClubSearchQueryTypeSchema,
  ClubStaffSchema,
  ClubsSearchSchema,
  PaginationSchema,
  SearchQuerySortSchema,
} from '../components'

const t = initTRPC.create()

export const clubsRouter = t.router({
  getClubsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.object({ data: ClubSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClubsIdMembers: t.procedure
    .input(z.object({ id: z.int(), page: z.int().exactOptional() }))
    .output(z.intersection(PaginationSchema, ClubMemberSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClubsIdStaff: t.procedure
    .input(z.object({ id: z.int() }))
    .output(ClubStaffSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClubsIdRelations: t.procedure
    .input(z.object({ id: z.int() }))
    .output(ClubRelationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClubs: t.procedure
    .input(
      z.object({
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        q: z.string().exactOptional(),
        type: ClubSearchQueryTypeSchema.exactOptional(),
        category: ClubSearchQueryCategorySchema.exactOptional(),
        order_by: ClubSearchQueryOrderbySchema.exactOptional(),
        sort: SearchQuerySortSchema.exactOptional(),
        letter: z.string().exactOptional(),
      }),
    )
    .output(ClubsSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
