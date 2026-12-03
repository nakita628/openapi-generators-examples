import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const employeesRouter = t.router({
  getEmployeesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(
      z.object({
        id: z.string().exactOptional(),
        username: z.string().exactOptional(),
        managerId: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
