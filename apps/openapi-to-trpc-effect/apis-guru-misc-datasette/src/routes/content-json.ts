import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const contentJsonRouter = t.router({
  getContentJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sql: Schema.String, _shape: Schema.Literal('array') }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
