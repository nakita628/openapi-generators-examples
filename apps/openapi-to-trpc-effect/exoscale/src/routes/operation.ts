import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OperationSchema } from '../components'

const t = initTRPC.create()

export const operationRouter = t.router({
  getOperationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
