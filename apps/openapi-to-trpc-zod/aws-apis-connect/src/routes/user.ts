import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetFederationTokenResponseSchema } from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  getUserFederateInstanceId: t.procedure
    .input(z.object({ InstanceId: z.string().min(1).max(100) }))
    .output(GetFederationTokenResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
