import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetHypeTrainStatusResponseSchema } from '../components'

const t = initTRPC.create()

export const hypetrainRouter = t.router({
  getHypetrainStatus: t.procedure
    .input(z.object({ broadcaster_id: z.string() }))
    .output(GetHypeTrainStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
