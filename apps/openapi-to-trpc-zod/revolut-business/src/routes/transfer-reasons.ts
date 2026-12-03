import { initTRPC, TRPCError } from '@trpc/server'
import { TransferReasonsSchema } from '../components'

const t = initTRPC.create()

export const transferReasonsRouter = t.router({
  getTransferReasons: t.procedure.output(TransferReasonsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
