import { initTRPC, TRPCError } from '@trpc/server'
import { StoredValueRequestSchema, StoredValueResponseSchema } from '../components'

const t = initTRPC.create()

export const storedvalueRouter = t.router({
  postStoredvalue: t.procedure
    .input(StoredValueRequestSchema)
    .output(StoredValueResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
