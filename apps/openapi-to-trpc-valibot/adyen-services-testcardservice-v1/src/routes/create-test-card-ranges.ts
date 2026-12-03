import { initTRPC, TRPCError } from '@trpc/server'
import { CreateTestCardRangesRequestSchema, CreateTestCardRangesResultSchema } from '../components'

const t = initTRPC.create()

export const createTestCardRangesRouter = t.router({
  postCreateTestCardRanges: t.procedure
    .input(CreateTestCardRangesRequestSchema)
    .output(CreateTestCardRangesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
