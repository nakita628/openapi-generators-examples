import { initTRPC, TRPCError } from '@trpc/server'
import { SendRequestSchema } from '../components'

const t = initTRPC.create()

export const sendRouter = t.router({
  postSend: t.procedure.input(SendRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
