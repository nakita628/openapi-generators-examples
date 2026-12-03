import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ResultResponseSchema } from '../components'

const t = initTRPC.create()

export const resultsRouter = t.router({
  getResultsResultFileId: t.procedure
    .input(z.object({ result_file_id: z.string() }))
    .output(ResultResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
