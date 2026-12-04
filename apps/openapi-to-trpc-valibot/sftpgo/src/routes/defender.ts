import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ApiResponseSchema, DefenderEntrySchema } from '../components'

const t = initTRPC.create()

export const defenderRouter = t.router({
  getDefenderHosts: t.procedure.output(v.array(DefenderEntrySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDefenderHostsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(DefenderEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDefenderHostsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
