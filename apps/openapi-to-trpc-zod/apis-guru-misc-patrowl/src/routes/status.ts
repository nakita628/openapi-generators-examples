import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ApiResponseSchema } from '../components'

const t = initTRPC.create()

export const statusRouter = t.router({
  getStatus: t.procedure.output(ApiResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStatusScanId: t.procedure
    .input(z.object({ scanId: z.int() }))
    .output(ApiResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
