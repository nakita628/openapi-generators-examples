import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CreateKeysAndCertificateResponseSchema } from '../components'

const t = initTRPC.create()

export const keysAndCertificateRouter = t.router({
  postKeysAndCertificate: t.procedure
    .input(v.partial(v.object({ setAsActive: v.boolean() })))
    .output(CreateKeysAndCertificateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
