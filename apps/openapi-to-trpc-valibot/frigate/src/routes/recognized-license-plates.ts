import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const recognizedLicensePlatesRouter = t.router({
  getRecognizedLicensePlates: t.procedure
    .input(
      v.partial(v.object({ split_joined: v.union([v.pipe(v.number(), v.integer()), v.null()]) })),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
