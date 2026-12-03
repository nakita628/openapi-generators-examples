import { initTRPC, TRPCError } from '@trpc/server'
import { SummarizedTaskViewSchema } from '../components'

const t = initTRPC.create()

export const snapshotsRouter = t.router({
  postSnapshots: t.procedure.output(SummarizedTaskViewSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
