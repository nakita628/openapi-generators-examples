import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListOutgoingCertificatesResponseSchema } from '../components'

const t = initTRPC.create()

export const certificatesOutGoingRouter = t.router({
  getCertificatesOutGoing: t.procedure
    .input(
      v.partial(
        v.object({
          pageSize: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          marker: v.pipe(v.string(), v.regex(/[A-Za-z0-9+\/]+={0,2}/), v.maxCodePoints(1024)),
          isAscendingOrder: v.boolean(),
        }),
      ),
    )
    .output(ListOutgoingCertificatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
