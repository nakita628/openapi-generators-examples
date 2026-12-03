import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ResultResponseSchema } from '../components'

const t = initTRPC.create()

export const resultsRouter = t.router({
  getResultsResultFileId: t.procedure
    .input(v.object({ result_file_id: v.string() }))
    .output(ResultResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
