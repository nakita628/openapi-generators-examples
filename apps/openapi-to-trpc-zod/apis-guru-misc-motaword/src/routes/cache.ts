import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OperationStatusSchema } from '../components'

const t = initTRPC.create()

export const cacheRouter = t.router({
  deleteCacheKey: t.procedure
    .input(z.object({ key: z.string() }))
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
