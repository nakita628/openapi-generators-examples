import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConvertResponseSchema } from '../components'

const t = initTRPC.create()

export const convertRouter = t.router({
  getConvert: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'from-value': Schema.String,
          'from-type': Schema.String,
          'to-type': Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConvertResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
