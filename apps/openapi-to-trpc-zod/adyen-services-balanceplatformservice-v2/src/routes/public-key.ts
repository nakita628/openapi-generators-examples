import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PublicKeyResponseSchema } from '../components'

const t = initTRPC.create()

export const publicKeyRouter = t.router({
  getPublicKey: t.procedure
    .input(z.object({ purpose: z.string().exactOptional(), format: z.string().exactOptional() }))
    .output(PublicKeyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
