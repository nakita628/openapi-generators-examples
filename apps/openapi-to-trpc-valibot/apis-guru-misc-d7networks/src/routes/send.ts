import { initTRPC, TRPCError } from '@trpc/server'
import { SendSMSRequestSchema } from '../components'

const t = initTRPC.create()

export const sendRouter = t.router({
  postSend: t.procedure.input(SendSMSRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
