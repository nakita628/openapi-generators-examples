import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const getlistenoireRouter = t.router({
  postGetlistenoire: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ keyid: Schema.String, getListeNoire: Schema.Literal('1') }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.instanceOf(File)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
