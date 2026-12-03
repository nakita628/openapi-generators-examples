import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { _200OKSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiMailServicePvtProvidersEmailProviderDkim: t.procedure
    .input(z.object({ EmailProvider: z.string().default('help@valdie.co') }))
    .output(_200OKSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
