import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { _200OKSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiMailServicePvtProvidersEmailProviderDkim: t.procedure
    .input(v.object({ EmailProvider: v.optional(v.string(), 'help@valdie.co') }))
    .output(_200OKSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
