import { initTRPC, TRPCError } from '@trpc/server'
import { BulkResponseSchema } from '../components'

const t = initTRPC.create()

export const bulkRouter = t.router({
  postBulk: t.procedure.output(BulkResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
