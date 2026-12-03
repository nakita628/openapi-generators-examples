import { initTRPC, TRPCError } from '@trpc/server'
import { OperationStatusSchema } from '../components'

const t = initTRPC.create()

export const downgradeProofreaderRouter = t.router({
  postDowngradeProofreader: t.procedure.output(OperationStatusSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
