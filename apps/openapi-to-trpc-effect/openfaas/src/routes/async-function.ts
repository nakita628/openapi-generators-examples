import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const asyncFunctionRouter = t.router({
  postAsyncFunctionFunctionName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ functionName: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAsyncFunctionFunctionNameNamespace: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ functionName: Schema.String, namespace: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
