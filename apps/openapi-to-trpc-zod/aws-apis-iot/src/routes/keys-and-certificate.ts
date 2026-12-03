import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CreateKeysAndCertificateResponseSchema } from '../components'

const t = initTRPC.create()

export const keysAndCertificateRouter = t.router({
  postKeysAndCertificate: t.procedure
    .input(z.object({ setAsActive: z.boolean().exactOptional() }))
    .output(CreateKeysAndCertificateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
