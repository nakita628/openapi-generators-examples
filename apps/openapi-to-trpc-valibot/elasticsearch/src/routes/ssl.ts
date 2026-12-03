import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SslCertificatesCertificateInformationSchema } from '../components'

const t = initTRPC.create()

export const sslRouter = t.router({
  getSslCertificates: t.procedure
    .output(v.array(SslCertificatesCertificateInformationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
