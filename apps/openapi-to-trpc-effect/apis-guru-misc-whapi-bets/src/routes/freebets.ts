import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FreeBetSchema } from '../components'

const t = initTRPC.create()

export const freebetsRouter = t.router({
  getFreebets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
          include: Schema.optionalKey(Schema.Array(Schema.String)),
          exclude: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FreeBetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
