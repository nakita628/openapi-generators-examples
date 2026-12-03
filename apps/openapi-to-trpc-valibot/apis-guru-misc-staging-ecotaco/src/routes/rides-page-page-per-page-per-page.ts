import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ridesPagePagePerPagePerPageRouter = t.router({
  getRidesPagePagePerPagePerPage: t.procedure
    .input(v.object({ page: v.number(), per_page: v.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRidesPagePagePerPagePerPage: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
