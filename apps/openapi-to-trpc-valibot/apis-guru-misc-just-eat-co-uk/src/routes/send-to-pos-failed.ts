import { initTRPC, TRPCError } from '@trpc/server'
import { SendToPosFailedSchema } from '../components'

const t = initTRPC.create()

export const sendToPosFailedRouter = t.router({
  postSendToPosFailed: t.procedure.input(SendToPosFailedSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
