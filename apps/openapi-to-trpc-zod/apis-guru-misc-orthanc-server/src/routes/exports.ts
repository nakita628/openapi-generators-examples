import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const exportsRouter = t.router({
  getExports: t.procedure
    .input(z.object({ limit: z.number().exactOptional(), since: z.number().exactOptional() }))
    .output(z.any().meta({ description: 'The list of exports' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteExports: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
