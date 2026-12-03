import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StartARaidResponseSchema } from '../components'

const t = initTRPC.create()

export const raidsRouter = t.router({
  postRaids: t.procedure
    .input(v.partial(v.object({ from_broadcaster_id: v.string(), to_broadcaster_id: v.string() })))
    .output(StartARaidResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRaids: t.procedure.input(v.object({ broadcaster_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
