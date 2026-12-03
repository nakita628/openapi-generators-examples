import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ridesPagePagePerPagePerPageRouter = t.router({
  getRidesPagePagePerPagePerPage: t.procedure
    .input(z.object({ page: z.number(), per_page: z.number() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRidesPagePagePerPagePerPage: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
