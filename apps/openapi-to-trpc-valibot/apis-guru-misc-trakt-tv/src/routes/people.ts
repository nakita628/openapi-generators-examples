import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const peopleRouter = t.router({
  getPeopleUpdatesIdStartDate: t.procedure.input(v.object({ start_date: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPeopleUpdatesStartDate: t.procedure.input(v.object({ start_date: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPeopleId: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPeopleIdListsTypeSort: t.procedure
    .input(
      v.object({
        id: v.string(),
        type: v.picklist(['all', 'personal', 'official']),
        sort: v.picklist(['popular', 'likes', 'comments', 'items', 'added', 'updated']),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeopleIdMovies: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPeopleIdShows: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
