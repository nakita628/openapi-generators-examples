import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ResultResponseSchema } from '../components'

const t = initTRPC.create()

export const resultsRouter = t.router({
  getResultsResultFileId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ result_file_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ResultResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
