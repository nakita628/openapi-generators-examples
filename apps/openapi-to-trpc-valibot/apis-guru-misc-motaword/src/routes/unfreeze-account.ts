import { initTRPC, TRPCError } from '@trpc/server'
import { OperationStatusSchema } from '../components'

const t = initTRPC.create()

export const unfreezeAccountRouter = t.router({
  postUnfreezeAccount: t.procedure.output(OperationStatusSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
