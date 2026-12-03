import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const functionRouter = t.router({
  postFunctionFunctionName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ functionName: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFunctionFunctionNameNamespace: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ functionName: Schema.String, namespace: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
