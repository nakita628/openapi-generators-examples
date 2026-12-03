import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetFederationTokenResponseSchema } from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  getUserFederateInstanceId: t.procedure
    .input(v.object({ InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)) }))
    .output(GetFederationTokenResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
