import { initTRPC, TRPCError } from '@trpc/server'
import { SendTokenRequestSchema, SendTokenSchema } from '../components'

const t = initTRPC.create()

export const sendTokenRouter = t.router({
  postSendToken: t.procedure
    .input(SendTokenRequestSchema)
    .output(SendTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
