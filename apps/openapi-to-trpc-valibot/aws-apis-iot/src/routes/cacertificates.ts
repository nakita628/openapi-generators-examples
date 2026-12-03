import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListCACertificatesResponseSchema } from '../components'

const t = initTRPC.create()

export const cacertificatesRouter = t.router({
  getCacertificates: t.procedure
    .input(
      v.partial(
        v.object({
          pageSize: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          marker: v.pipe(v.string(), v.regex(/[A-Za-z0-9+\/]+={0,2}/), v.maxCodePoints(1024)),
          isAscendingOrder: v.boolean(),
          templateName: v.pipe(
            v.string(),
            v.regex(/^[0-9A-Za-z_-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(36),
          ),
        }),
      ),
    )
    .output(ListCACertificatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
