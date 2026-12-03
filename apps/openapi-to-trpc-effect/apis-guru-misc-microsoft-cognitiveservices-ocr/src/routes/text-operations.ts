import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TextOperationResultSchema } from '../components'

const t = initTRPC.create()

export const textOperationsRouter = t.router({
  getTextOperationsOperationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ operationId: Schema.String })))
    .output(Schema.toStandardSchemaV1(TextOperationResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
