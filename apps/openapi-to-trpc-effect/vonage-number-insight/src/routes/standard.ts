import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { NiResponseJsonStandardSchema } from '../components'

const t = initTRPC.create()

export const standardRouter = t.router({
  getStandardFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['json', 'xml']),
          number: Schema.String.check(Schema.isPattern(/^[0-9-+\(\)\s]*$/)),
          country: Schema.optionalKey(Schema.String.check(Schema.isPattern(/[A-Z]{2}/))),
          cnam: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([NiResponseJsonStandardSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
