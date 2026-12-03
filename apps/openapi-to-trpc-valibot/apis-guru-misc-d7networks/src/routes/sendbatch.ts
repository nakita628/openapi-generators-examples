import { initTRPC, TRPCError } from '@trpc/server'
import { BulkSMSRequestSchema } from '../components'

const t = initTRPC.create()

export const sendbatchRouter = t.router({
  postSendbatch: t.procedure.input(BulkSMSRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
