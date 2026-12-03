import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TablebaseJsonSchema } from '../components'

const t = initTRPC.create()

export const standardRouter = t.router({
  getStandard: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fen: Schema.String,
          dtc: Schema.optionalKey(Schema.Literals(['never', 'auxiliary', 'always'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TablebaseJsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
