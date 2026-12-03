import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LISTENOIREReponseSchema } from '../components'

const t = initTRPC.create()

export const setlistenoireRouter = t.router({
  postSetlistenoire: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          keyid: Schema.String,
          setlisteNoire: Schema.Literal('1'),
          num: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LISTENOIREReponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
