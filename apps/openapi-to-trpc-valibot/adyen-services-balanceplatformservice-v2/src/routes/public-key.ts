import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PublicKeyResponseSchema } from '../components'

const t = initTRPC.create()

export const publicKeyRouter = t.router({
  getPublicKey: t.procedure
    .input(v.partial(v.object({ purpose: v.string(), format: v.string() })))
    .output(PublicKeyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
