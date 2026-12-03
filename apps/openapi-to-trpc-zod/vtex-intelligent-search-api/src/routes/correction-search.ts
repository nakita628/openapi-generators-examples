import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CorrectionSchema } from '../components'

const t = initTRPC.create()

export const correctionSearchRouter = t.router({
  getCorrectionSearch: t.procedure
    .input(
      z.object({
        query: z.string().exactOptional(),
        locale: z.string().nullable().exactOptional(),
      }),
    )
    .output(CorrectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
