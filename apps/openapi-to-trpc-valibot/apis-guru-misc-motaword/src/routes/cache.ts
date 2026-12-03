import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OperationStatusSchema } from '../components'

const t = initTRPC.create()

export const cacheRouter = t.router({
  deleteCacheKey: t.procedure
    .input(v.object({ key: v.string() }))
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
