import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { X509AuthProviderResponseSchema } from '../components'

const t = initTRPC.create()

export const x509AuthProviderRouter = t.router({
  getX509AuthProvider: t.procedure
    .output(Schema.toStandardSchemaV1(X509AuthProviderResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
