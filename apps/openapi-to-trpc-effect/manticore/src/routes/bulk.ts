import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BulkResponseSchema } from '../components'

const t = initTRPC.create()

export const bulkRouter = t.router({
  postBulk: t.procedure.output(Schema.toStandardSchemaV1(BulkResponseSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
