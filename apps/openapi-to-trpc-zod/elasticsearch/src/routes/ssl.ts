import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SslCertificatesCertificateInformationSchema } from '../components'

const t = initTRPC.create()

export const sslRouter = t.router({
  getSslCertificates: t.procedure
    .output(z.array(SslCertificatesCertificateInformationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
