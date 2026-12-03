import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PhoneValidateResponseSchema } from '../components'

const t = initTRPC.create()

export const phoneValidateRouter = t.router({
  getPhoneValidate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          number: Schema.String,
          'country-code': Schema.optionalKey(Schema.String),
          ip: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PhoneValidateResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
