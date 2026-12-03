import { initTRPC, TRPCError } from '@trpc/server'
import { CacheInvalidationRequestSchemaSchema } from '../components'

const t = initTRPC.create()

export const cachekeyRouter = t.router({
  postCachekeyInvalidate: t.procedure.input(CacheInvalidationRequestSchemaSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
