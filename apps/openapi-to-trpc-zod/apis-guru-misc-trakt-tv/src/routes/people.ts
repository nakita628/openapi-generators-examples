import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const peopleRouter = t.router({
  getPeopleUpdatesIdStartDate: t.procedure.input(z.object({ start_date: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPeopleUpdatesStartDate: t.procedure.input(z.object({ start_date: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPeopleId: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPeopleIdListsTypeSort: t.procedure
    .input(
      z.object({
        id: z.string(),
        type: z.enum(['all', 'personal', 'official']),
        sort: z.enum(['popular', 'likes', 'comments', 'items', 'added', 'updated']),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeopleIdMovies: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPeopleIdShows: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
