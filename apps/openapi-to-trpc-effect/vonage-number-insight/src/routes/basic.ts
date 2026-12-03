import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { NiResponseJsonBasicSchema } from '../components'

const t = initTRPC.create()

export const basicRouter = t.router({
  getBasicFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['json', 'xml']),
          number: Schema.String.check(Schema.isPattern(/^[0-9-+\(\)\s]*$/)),
          country: Schema.optionalKey(Schema.String.check(Schema.isPattern(/[A-Z]{2}/))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NiResponseJsonBasicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
