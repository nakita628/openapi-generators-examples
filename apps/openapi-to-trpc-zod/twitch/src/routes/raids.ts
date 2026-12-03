import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StartARaidResponseSchema } from '../components'

const t = initTRPC.create()

export const raidsRouter = t.router({
  postRaids: t.procedure
    .input(
      z.object({
        from_broadcaster_id: z.string().exactOptional(),
        to_broadcaster_id: z.string().exactOptional(),
      }),
    )
    .output(StartARaidResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRaids: t.procedure.input(z.object({ broadcaster_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
