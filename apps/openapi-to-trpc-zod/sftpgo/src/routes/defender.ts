import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ApiResponseSchema, DefenderEntrySchema } from '../components'

const t = initTRPC.create()

export const defenderRouter = t.router({
  getDefenderHosts: t.procedure.output(z.array(DefenderEntrySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDefenderHostsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(DefenderEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDefenderHostsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
