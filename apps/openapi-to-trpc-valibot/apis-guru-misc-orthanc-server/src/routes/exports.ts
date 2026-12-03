import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const exportsRouter = t.router({
  getExports: t.procedure
    .input(v.partial(v.object({ limit: v.number(), since: v.number() })))
    .output(v.pipe(v.any(), v.description('The list of exports')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExports: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
