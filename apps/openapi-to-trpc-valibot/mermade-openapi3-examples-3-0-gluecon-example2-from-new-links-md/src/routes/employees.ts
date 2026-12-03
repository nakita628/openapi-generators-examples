import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const employeesRouter = t.router({
  getEmployeesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ id: v.string(), username: v.string(), managerId: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
