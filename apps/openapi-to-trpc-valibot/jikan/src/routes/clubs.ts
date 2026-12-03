import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ data: ClubSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClubsIdMembers: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        page: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.intersect([PaginationSchema, ClubMemberSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClubsIdStaff: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(ClubStaffSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClubsIdRelations: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(ClubRelationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClubs: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.integer()),
          limit: v.pipe(v.number(), v.integer()),
          q: v.string(),
          type: ClubSearchQueryTypeSchema,
          category: ClubSearchQueryCategorySchema,
          order_by: ClubSearchQueryOrderbySchema,
          sort: SearchQuerySortSchema,
          letter: v.string(),
        }),
      ),
    )
    .output(ClubsSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
