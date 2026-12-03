import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ApiResponseSchema } from '../components'

const t = initTRPC.create()

export const stopRouter = t.router({
  getStopScanId: t.procedure
    .input(v.object({ scanId: v.pipe(v.number(), v.integer()) }))
    .output(ApiResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
