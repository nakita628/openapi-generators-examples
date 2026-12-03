import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetLogo200ResponseSchema } from '../components'

const t = initTRPC.create()

export const logoRouter = t.router({
  getLogo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          symbol: Schema.String,
          exchange: Schema.optionalKey(Schema.String),
          mic_code: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetLogo200ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
