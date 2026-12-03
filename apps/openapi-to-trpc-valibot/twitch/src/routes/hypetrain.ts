import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetHypeTrainStatusResponseSchema } from '../components'

const t = initTRPC.create()

export const hypetrainRouter = t.router({
  getHypetrainStatus: t.procedure
    .input(v.object({ broadcaster_id: v.string() }))
    .output(GetHypeTrainStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
