import { initTRPC, TRPCError } from '@trpc/server'
import { RecurringDetailsRequestSchema, RecurringDetailsResultSchema } from '../components'

const t = initTRPC.create()

export const listRecurringDetailsRouter = t.router({
  postListRecurringDetails: t.procedure
    .input(RecurringDetailsRequestSchema)
    .output(RecurringDetailsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
