import { initTRPC, TRPCError } from '@trpc/server'
import { StoredValueLoadRequestSchema, StoredValueLoadResponseSchema } from '../components'

const t = initTRPC.create()

export const loadRouter = t.router({
  postLoad: t.procedure
    .input(StoredValueLoadRequestSchema)
    .output(StoredValueLoadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
