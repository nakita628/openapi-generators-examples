import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateSslCertificateRequestSchema,
  SslCertificateRequestDetailSchema,
  SslCertificateRequestSchema,
} from '../components'

const t = initTRPC.create()

export const sslcertificaterequestsRouter = t.router({
  getSslcertificaterequests: t.procedure
    .input(
      z.object({
        skip: z
          .int32()
          .meta({ description: 'The number of items to skip in the resultset.' })
          .exactOptional(),
        take: z
          .int32()
          .meta({
            description:
              'The number of items to return in the resultset. The returned count can be equal or less than this number.',
          })
          .exactOptional(),
      }),
    )
    .output(z.array(SslCertificateRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSslcertificaterequests: t.procedure.input(CreateSslCertificateRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSslcertificaterequestsId: t.procedure
    .input(z.object({ id: z.int32().meta({ description: 'The id of the certificate request.' }) }))
    .output(SslCertificateRequestDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSslcertificaterequestsId: t.procedure
    .input(z.object({ id: z.int32().meta({ description: 'The id of the certificate request.' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
