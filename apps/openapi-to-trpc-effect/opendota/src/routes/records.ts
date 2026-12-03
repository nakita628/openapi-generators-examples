import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RecordsResponseSchema } from '../components'

const t = initTRPC.create()

export const recordsRouter = t.router({
  getRecordsField: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ field: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(RecordsResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
