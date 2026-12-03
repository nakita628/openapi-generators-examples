import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListCertificatesByCAResponseSchema } from '../components'

const t = initTRPC.create()

export const certificatesByCaRouter = t.router({
  getCertificatesByCaCaCertificateId: t.procedure
    .input(
      v.object({
        caCertificateId: v.pipe(v.string(), v.regex(/(0x)?[a-fA-F0-9]+/), v.codePoints(64)),
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
        marker: v.optional(
          v.pipe(v.string(), v.regex(/[A-Za-z0-9+\/]+={0,2}/), v.maxCodePoints(1024)),
        ),
        isAscendingOrder: v.optional(v.boolean()),
      }),
    )
    .output(ListCertificatesByCAResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
